#!/usr/bin/env python3
"""
Comparison 1 (Danni's positioning doc, 18 Dec 2026): Table I's rows in
unseen regions (leave one region out, all segments), scored against the
old reference (slope_curve: one average grade per 50 m segment) and the
new one (slope_curve_pw: the same curve on every 5 m piece, piece times
summed). The *_pw runs of cluster/refresh_harness.sh have both arms on the
same rows; their skill_ci.csv bootstraps regions against slope_curve_pw.

Output: results/comparison1_pw.csv and a printed table.
Run:    python t3_pw_summary.py
"""

from pathlib import Path

import pandas as pd

RES = Path("results")
ROWS = [("Tobler 1993", "terrain15m", "tobler", None),
        ("Campbell 2022", "terrain15m", "campbell", None),
        ("STRIDE 2024", "terrain15m", "stride", "stride_refit"),
        ("Slope curve (50 m)", "terrain15m", "slope_curve", None),
        ("OSM tags", "terrain15m", "lin_tags", "gbm_tags"),
        ("30 m vegetation", "landcover", "lin_rs", "gbm_rs"),
        ("Embeddings", "aef", "lin_rs", "gbm_rs"),
        ("Lidar vegetation (14)", "veg15_lidarveg", "lin_rs", "gbm_rs"),
        ("Terrain", "terrain15m", "lin_rs", "gbm_rs"),
        ("Terrain + emb. + tags", "aef_terrain", "lin_both", "gbm_both"),
        ("Eq. (1), one input", "terrain15m", "terrain_curve", None)]


def main():
    out = []
    for label, run, *arms in ROWS:
        d = RES / f"t3_harness_{run}_pw"
        met = pd.read_csv(d / "metrics.csv")
        met = met[(met.split == "loro") & (met.subset == "all")
                  ].set_index("arm")
        ci = pd.read_csv(d / "skill_ci.csv")
        ci = ci[ci.split == "loro"].set_index("arm")
        old, pw = met.crps_log["slope_curve"], met.crps_log["slope_curve_pw"]
        for arm in [a for a in arms if a]:
            c = met.crps_log[arm]
            out.append({
                "row": label, "run": run, "arm": arm, "crps_log": c,
                "skill_vs_50m_pct": 100 * (1 - c / old),
                "skill_vs_5m_pct": 100 * (1 - c / pw),
                "lo_vs_5m": ci.skill_lo.get(arm), "hi_vs_5m": ci.skill_hi.get(arm),
                "pw_vs_50m_pct": 100 * (1 - pw / old)})
    t = pd.DataFrame(out)
    t.to_csv(RES / "comparison1_pw.csv", index=False)
    print(t.round(2).to_string(index=False))


if __name__ == "__main__":
    main()
