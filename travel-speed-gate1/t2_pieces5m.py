#!/usr/bin/env python3
"""
Comparison 1 (Danni's positioning doc, 18 Dec 2026): the grade of every
5 m piece of a segment, for a slope baseline that treats slope as finely
as Campbell et al. 2022 (slope at every GPS point) instead of one average
grade per 50 m segment.

Same profile as t2_terrain5m.py: along the segment's matched path every
1 m, bilinear on the cached 5 m USGS grid (the grid T1's slope comes
from), gaps filled when >= 90% of the path has elevation. The path is cut
at 0, 5, 10, ... m; a last piece shorter than 2.5 m is merged into the one
before it.

Output: data/t2/pieces5m_<region>.parquet, one row per segment:
  segment_id, n_pieces, g00 g01 ... (grade of each piece, rise / run in
  the direction of travel), l00 l01 ... (its length, m). Segments without
  a profile have n_pieces = 0 (the harness then uses T1's one slope).
Run:    python t2_pieces5m.py --region <key> ...  |  --all
"""

import argparse
from pathlib import Path

import numpy as np
import pandas as pd
from pyproj import Transformer

import regions
from t2_terrain1m import parse, resample
from t2_terrain5m import Pieces

SEG = Path("data/t1_all/segments_L50.parquet")
OUT = Path("data/t2")
STEP = 5          # piece length, m (points are 1 m apart)
MIN_LAST = 2.5    # a shorter last piece joins the one before


def cut(z):
    """Grades and lengths of the 5 m pieces of a 1 m elevation profile."""
    n = len(z)
    br = list(range(0, n, STEP))
    if br[-1] != n - 1:
        br.append(n - 1)
    if len(br) > 2 and br[-1] - br[-2] < MIN_LAST:
        del br[-2]
    br = np.asarray(br)
    dl = np.diff(br).astype(float)
    return (z[br[1:]] - z[br[:-1]]) / dl, dl


def run(key):
    epsg = regions.utm_epsg(key)
    seg = pd.read_parquet(SEG, columns=["region", "analysis_walk",
                                        "segment_id", "geometry_wkt",
                                        "lat0", "lon0"],
                          filters=[("region", "==", key)])
    seg = seg[seg.analysis_walk].reset_index(drop=True)
    to_utm = Transformer.from_crs(4326, epsg, always_xy=True)
    to_geo = Transformer.from_crs(epsg, 4326, always_xy=True)
    pieces = Pieces(key)
    owner = np.full(len(seg), len(pieces.ext))     # one grid at a time
    for i, e in enumerate(pieces.ext):
        m = ((owner == len(pieces.ext)) & (seg.lon0 >= e["xmin"])
             & (seg.lon0 <= e["xmax"]) & (seg.lat0 >= e["ymin"])
             & (seg.lat0 <= e["ymax"])).to_numpy()
        owner[m] = i
    ids, gs, ls = [], [], []
    for n, i in enumerate(np.argsort(owner, kind="stable")):
        ids.append(seg.segment_id.iat[i])
        g = dl = np.empty(0)
        lon, lat = parse(seg.geometry_wkt.iat[i])
        x, y = to_utm.transform(lon, lat)
        x, y, L = resample(np.asarray(x), np.asarray(y))
        if x is not None:
            plon, plat = to_geo.transform(x, y)
            z = pieces.sample(np.asarray(plon), np.asarray(plat), "z")
            if np.isfinite(z).mean() >= 0.9:
                z = pd.Series(z).interpolate(
                    limit_direction="both").to_numpy()
                g, dl = cut(z)
        gs.append(g)
        ls.append(dl)
        if n % 20000 == 0:
            print(f"  {key}: {n:,} / {len(seg):,}", flush=True)
    k = max((len(g) for g in gs), default=0)
    G = np.full((len(ids), k), np.nan, np.float32)
    Ln = np.full((len(ids), k), np.nan, np.float32)
    for j, (g, dl) in enumerate(zip(gs, ls)):
        G[j, :len(g)], Ln[j, :len(dl)] = g, dl
    out = pd.DataFrame({"segment_id": ids,
                        "n_pieces": [len(g) for g in gs]})
    out = pd.concat([out, pd.DataFrame(G, columns=[f"g{j:02d}"
                                                   for j in range(k)]),
                     pd.DataFrame(Ln, columns=[f"l{j:02d}"
                                               for j in range(k)])], axis=1)
    OUT.mkdir(parents=True, exist_ok=True)
    f = OUT / f"pieces5m_{key}.parquet"
    out.to_parquet(f, index=False)
    has = out.n_pieces > 0
    print(f"wrote {f}: {len(out):,} segments, pieces for {has.mean():.1%},"
          f" pieces per segment median {out.n_pieces[has].median():.0f}"
          f" (max {k})", flush=True)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--region", nargs="*", default=[])
    ap.add_argument("--all", action="store_true")
    a = ap.parse_args()
    keys = a.region
    if a.all:
        built = set(pd.read_parquet(SEG, columns=["region"]).region)
        keys = [k for k in regions.CANDIDATES if k in built]
    for k in keys:
        run(k)


if __name__ == "__main__":
    main()
