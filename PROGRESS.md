# Progress log

One entry per working day: what was done, the numbers, decisions, what's
next. Details and reasons for every decision: `DECISIONS_LOG.md`.

## Status (12 Oct 2026, 03:00 CDT)

**Stage: T1 complete; T2 tier 1 done; T3 harness running on everything.**
- **T1:** 17 regions, 16 from full OSM downloads plus the lab crawl, and the
  Bay Area from the lab crawl only. (12 Nov, #136: the Bay Area is dropped;
  16 regions, all from the same sources, rebuilt as T1 v1.1.)
- **T2:** elevation terrain at 5 m and 1 m, vegetation, satellite
  embeddings.
- **Lead result:** terrain from elevation data beats OSM tags in unseen
  regions (`docs/NEXT_STEPS.md` §1a).

| Region | Data | Hiking traces | Walking outings | Peak speed v0 (km/h) | Slope sensitivity k | 1 m lidar under trails |
|---|---|---|---|---|---|---|
| White Mountains, NH | API + lab | 235 | 189 | 4.23 | 2.10 | 100% |
| Adirondack High Peaks, NY | API + lab | 103 | 74 | 4.06 | 2.21 | 99% |
| Catskills, NY | API + lab | 73 | 60 | 4.19 | 1.91 | 100% |
| Green Mountains, VT | API + lab | 56 | 25 | 4.52 | 2.46 | 100% |
| Shenandoah, VA | API + lab | 83 | 41 | 4.57 | 1.14 | 100% |
| Great Smoky Mountains, TN/NC | API + lab | 69 | 58 | 3.95 | 1.06 | 88% |
| Asheville / Pisgah, NC | API + lab | 75 | 38 | 4.02 | 1.21 | 90% |
| Colorado Front Range (Boulder–Golden) | API + lab | 206 | 97 | 4.46 | 1.94 | 96% |
| Wasatch Front (Salt Lake City), UT | API + lab | 131 | 91 | 4.80 | 2.06 | 92% |
| Cascades I-90 + Alpine Lakes, WA | API + lab | 684 | 528 | 4.37 | 1.72 | 83% |
| Columbia River Gorge, OR/WA | API + lab | 104 | 67 | 4.63 | 1.55 | 27% (mostly 3 m) |
| Olympic NP (north), WA | API + lab | 175 | 163 | 4.08 | 1.10 (coarse DEM) | 34% |
| Bay Area hills, CA | lab only | 177 | 102 | 4.42 | 1.37 | 98% |
| San Gabriel Mountains (LA), CA | API + lab | 141 | 116 | 4.08 | 1.93 | 100% |
| Yosemite Valley + High Sierra, CA | API + lab | 92 | 86 | 4.17 | 1.88 | 70% |
| Lake Tahoe, CA/NV | API + lab | 230 | 94 | 4.17 | 1.67 | 95% |
| North Shore Mountains (Vancouver), BC | API + lab | 242 | 165 | 4.38 | 1.64 (coarse DEM) | 0% |
| **All 17 pooled** | | **2,876** | **1,994** (sum; 1,992 unique) | **4.31** | **1.80** | |

Tobler (1993): v0 = 6.0 km/h, k = 3.5, fastest slope −5%. Walking analysis
set: 290,640 segments of 50 m, 1,992 outings, 4,702 moving hours, 14,532
km.

---

## Sat 19 Dec 2026

- **Comparison 1 (Danni's doc "IGARSS draft: positioning against Campbell
  et al.", 18 Dec): a 5 m piecewise slope baseline.** Prof. Jacobs asked at
  the 14 Dec talks for a comparison with the current state of the art.
  New `t2_pieces5m.py` cuts each segment's path into 5 m pieces on the
  same 5 m DEM (pieces for 100% of segments, median 10 per segment). New
  harness arm `slope_curve_pw`: the refitted slope curve on every piece,
  piece times summed, same spread model; pieces shifted so their mean
  grade is T1's slope (r = 0.996 before the shift). `--baseline
  slope_curve_pw` scores every arm against it. Cluster job 501376
  re-ran Table I's five runs (`results/t3_harness_*_pw`, summary
  `results/comparison1_pw.csv` from `t3_pw_summary.py`); the arms they
  share with the v1.1 runs agree to 1e-11.
- Result, unseen regions (CRPS skill vs the 5 m reference, 95% CI over
  regions):
  - The 5 m reference beats the 50 m slope curve by +0.85% [0.2, 1.3].
  - **Terrain still wins:** +1.3% [0.4, 2.4] / +2.0% [0.8, 3.7] (was
    +2.1 / +2.8 vs 50 m); above the reference in 13 / 14 of 16 regions,
    above tags in 14 / 13. Terrain + emb. + tags +2.5 / +2.9.
  - No longer above the reference: OSM tags (-0.0 / -0.6), Campbell 2022
    (-0.8), refitted STRIDE (-0.6), Eq. (1) (-0.2), lidar vegetation
    (14 regions). AlphaEarth embeddings +0.5 / +0.3, CIs cross 0.
  - Whole hikes: median time error 13.7% (5 m) vs 13.5% (50 m), no gain.
- Next: Comparison 2 (STRIDE with density + a fitted scale), then the
  reframing around Campbell and STRIDE. Revised draft to Danni ~5 Jan.

## Sun 13 Dec 2026

- Prompter for Monday's talk (MVRL Mentored Students Presentation, Mon 14 Dec,
  4:00-5:00 pm, McKelvey 1037; five presenters): `final_report/talk_script/
  MVRL_Prompter_2026-12-14.md` + phone PDF (8 pages) and letter PDF (4 pages).
  Slide-by-slide script from the deck's speaker notes (~810 words, 8-9 min),
  timings, likely questions (incl. CRPS and the stop rule, from the report),
  the IGARSS ask to Prof. Jacobs, and Monday's logistics (Li call at 3:00).

## Fri 11 Dec 2026

- Practice meeting with Danni (paper + final slides). Her slide notes:
  name the embeddings, and show how the models work right after the data,
  as a nicer flowchart.
- Slides updated: new slide 4 "How it works: inputs, models, score" (native
  flowchart: six input groups per 50 m piece -> reference curve / additive
  + trees / learned Tobler (terrain -> small network -> Tobler's constants)
  -> range of speeds -> CRPS on the 16th region). Slide 6 now says
  "AlphaEarth embeddings" with a one-line note (Google's satellite
  embeddings, 64 numbers per 10 m pixel). 10 main + 3 backup slides
  (~8-9 min). Talk script PDF updated to match.
- Next: Canvas (report + slides) due tonight 11:59 pm; talk Mon 14 Dec.

## Tue 8 Dec 2026

- **IGARSS paper: final version, no rewrite.** Brian decided to submit
  Claude's text as it is after going over it with Danni on Friday (11 Dec),
  instead of rewriting it in his own words. The five sentences decided in
  November and left for the rewrite are now written in: learned Tobler
  (Table I, last row; beats the trees by +1.2 points [0.6, 1.8] with its own
  spread, #130), NAIP imagery (helps in known regions, not unseen ones;
  earlier data version, #130), coarser elevation (10 m / 30 m keep the gain,
  #131), the stop rule (#123) and Copernicus GLO-30 (#132) in Limits.
  SatlasPretrain added to refs.bib. The Acknowledgment now says Claude
  drafted every section and that the authors reviewed it and are
  responsible. Main text still ends on page 4 (references on 4-5).
- Author emails added to the author block at Brian's request (one line
  under the address; #133 had planned them for January). Main text still
  ends on page 4. Brian OK'd committing them to the private repo (75761bc).
- Slack message to Danni drafted (paper attached; asks to go over the paper
  and the CSE 5999 slides on Friday). Brian sends it.
- Printable talk script for the 14 Dec final presentation to Prof. Jacobs:
  `final_report/talk_script/Dec14_Talk_Script.pdf` (2 pages: one line per
  slide, likely questions with answers, and the IGARSS ask: read the paper
  before ~8 Jan, still OK to present in Reykjavik?) (b8bcca0).
- Final presentation cut to ~8 minutes after the course's Slack guidance
  (about 8 min, high level, easy to follow; be ready for high-level
  questions): 9 main slides (title, problem, what I did, Tobler, main
  result, White Mountains map, whole hikes, takeaways, thanks) + 3 backup
  slides (region by region, other checks, models). Speaker notes ~690
  words. The 19-slide version is in git history (b8bcca0). Talk script PDF
  rewritten to match.
- Next: Brian sends main.pdf to Danni; Friday 11 Dec they go over the paper
  and the slides; Canvas (report + slides) due 11 Dec 11:59 pm; talk Mon
  14 Dec; IGARSS submission ~8 Jan (due ~10 Jan).

## Sun 6 Dec 2026

- **CSE 5999 final deliverables (both due Fri 11 Dec, 11:59 pm), drafted by
  Claude at Brian's request; Brian submits.** The AI use is stated in the
  report's Sec. 6 and on the last slide.
  - `final_report/Zhou_Final_Report.pdf`: CVPR template, 9 pages (7.5 text +
    references), 34 references (9 from CVPR(W)/ICCV/ECCV/NeurIPS/ICLR). Built
    from the IGARSS draft and v1.1 results, plus a pipeline diagram, a
    per-region table (`t3_harness_terrain15m/loro_by_region.csv`), learned
    Tobler's constants and the White Mountains pace map. The imagery rows are
    October data (not rerun), as the table says.
  - `final_report/Zhou_Final_Presentation.pptx` (+ PDF): 19 slides for about
    20 minutes, following Canvas's outline, speaker notes on every slide.
    Built by `final_report/slides_build/build_slides.js` (pptxgenjs 3.12.0,
    installed there with Brian's OK; `node_modules` is gitignored).
  - Figure titles fixed for 16 regions: `plot_constants.py` (learned Tobler
    constants, redrawn on v1.1) and `t4_trail_map.py` ("other 15 regions";
    redrawn from `wm_pieces.parquet`).
- Plan change (3 Dec, Brian): cancel the 4 Dec meeting with Danni; go over the
  draft on Fri 11 Dec. Canvas asks to practise the talk with the PhD mentor.
- The IGARSS paper's rewrite in Brian's own words has not started.

## Sun 29 Nov 2026

- **Rewrite guide (Claude Doc) on v1.1:** every number in it now matches the
  paper (48 edits), plus a "What changed" row for v1.1 and a new day plan:
  Data + Methods Mon 30 Nov, Results + Discussion + Introduction Tue 1 Dec,
  Abstract and send Wed 2 Dec. Guide-only numbers recomputed: learned Tobler
  k 2.1–2.7, peak speed 4.5 → 3.5 km/h from smooth to steppy trail; Copernicus
  (own slope) terrain +0.9 / +1.9 vs tags +1.6 / +1.7. Imagery numbers stay
  October's (not rerun; the paper sentence has no numbers).
- **Two Methods numbers missed on 24 Nov, fixed:** segments scored 289,679 →
  283,755 (`t3_harness/summary.json`), first-km shrink 0.61 → 0.60 (median
  of `knobs.csv` beta). Added to `paper/CHANGED_NUMBERS_v1.1.md`. PDF rebuilt:
  still 4 pages of text.
- **Rewrite status:** not started; all five sections are still Claude's
  drafts (files unchanged since 24 Nov).

## Tue 24 Nov 2026

- **All 32 harness runs checked** (finished 23 Nov 19:08): every results
  folder rewritten, no errors in the logs.
- **Part 4 of the refresh** (`cluster/refresh_v11_post.sh`, job 397408,
  10 min, no downloads): robust summary, the de-identified table for the
  learned Tobler, Fig. 1 inset data, tag transfer, sparse traces, travel
  modes, trail map, lidar vegetation effects, explainer data. (Job 397407
  stopped at `t3_coarse_summary.py`, a laptop script; it ran on the laptop.)
- **Learned Tobler rerun** on the v1.1 table (laptop, ~6 min, 5 splits ×
  3 seeds). Same story as October: ties the trees scored the harness's way;
  with its own spread it beats them in 4 of 5 tests (unseen regions +1.17
  [0.63, 1.83]).
- **The new numbers** (decision #138). Two scripts now produce them, and
  both reproduce October's printed values from the October files:
  `make_paper_table.py` (Table I) and `paper_numbers.py` (everything else,
  old → new). **Main result unchanged: terrain +2.1% / +2.8% in unseen
  regions.** Changes in meaning: terrain beats tags in 14 of 16 regions
  (North Shore now a tie); hidden climbing is about half of the gain;
  embeddings help about half as much as terrain everywhere; 30 m land
  cover hurts in unseen regions.
- **Paper updated:** Table I, all figures (Fig. 1 has 16 regions, no orange
  dot), and every number in the draft text; a sentence that had lost its
  first words to a comment line fixed. Still 4 pages + references. Brian's
  list: `paper/CHANGED_NUMBERS_v1.1.md`.
- **Next (plan):** Brian starts the Introduction today; Wed 25 Brian
  rewrites Methods; Thanksgiving Thu–Fri; Sat 28 – Tue 1 Dec Results and
  Discussion; Wed 2 Dec full draft to Danni, Tianyi and Prof. Jacobs.

## Mon 23 Nov 2026

- **The v1.1 refresh stalled for 4 days.**
  - The fetch job (389906) did the 1 m DEM and terrain1m, then failed at
    18:38 on 19 Nov in `t2_embed.py`: a truncated HTTP range read of an
    AlphaEarth tile.
  - So both harness arrays sat as DependencyNeverSatisfied. The lidar job
    (389907) finished fine at 01:50 on 20 Nov, with 1.68 GB of new
    downloads.
- **Fix:**
  - `t2_embed.py` retries a tile 5 times, 60 s apart, and gained
    `--skip-done`.
  - `cluster/refresh_v11_fetch2.sh` runs the rest: embeddings for the
    built regions only (the 19 Nov list wrongly held unbuilt candidates),
    weather, the terrain curve, terrain effects.
  - Resubmitted as fetch2 394536; harness arrays 394537 (25 runs) and
    394538 (7 runs) wait for it.
- **Plan for Thanksgiving week:**
  - Tue: new numbers; learned Tobler rerun; the changed-numbers list.
  - Tue/Wed: Brian rewrites the Introduction and Methods.
  - Thu/Fri: Thanksgiving.
  - Sat 28 Nov to Tue 1 Dec: Results and Discussion.
  - Wed 2 Dec: the full draft. **Danni agreed** at the 20 Nov meeting
    (Brian, 23 Nov).
- Progress Report #3 was submitted (Brian, 23 Nov).

## Thu 19 Nov 2026

- Brian had an exam all week, so no sessions ran 14-18 Nov. The plan
  (new numbers over the weekend, rewrite Mon-Thu, full draft Fri 20 Nov)
  slipped.
- **Brief for Fri 20 Nov:** `meeting_plots/nov20_update/weekly_update.html`
  produces `Weekly_Update_16-20Nov.pdf` (one page, plain words). It covers
  the implementation details in Methods, T1 v1.1 against October, and
  "the older OSM data has no timestamps". It asks Danni to move the full
  draft to **Wed 2 Dec**.
- **Refresh phase 1** (job 381389) ran its size checks:
  - new lidar blocks: 4,576, about **2.19 GB** (San Gabriels 1.41,
    Shenandoah 0.39, Tahoe 0.17);
  - embeddings: most segments reuse October's values; about 33,000 are
    to fetch (Cascades 10,685).
  - The 1 m DEM count is pending.
  - The OSM downloads used 8.45 GB of the 11 GB cap, so about 2.5 GB is
    left: the lidar alone uses most of it. Ask Brian before phase 2.
- 1 m DEM size check: 162 new cells (~0.16 GB). **Brian raised the cap
  to 13 GB in all (19 Nov)**, so the new lidar + DEM may add up to 4.5 GB;
  the jobs stop at 4.0 GB (`cluster/v11_common.sh` guard).
- **Submitted 19 Nov:**
  - `refresh_v11_fetch.sh` (job 389906): 1 m DEM, terrain1m, embeddings
    with --reuse, weather, terrain curve and effects;
  - `refresh_v11_lidar.sh` (job 389907): lidar vegetation, then strata;
  - harness array 389908: 25 runs, after the fetch job;
  - harness array 389909: 7 vegetation runs, after both jobs.
  - Then: the learned Tobler (laptop, from the harness folds), the paper
    tables and figures, and the paper's numbers (v1.1).
- **CSE 5999 Progress Report #3:** `progress_report_3/`, CVPR template, 4
  pages, 20 references, all 7 required sections.
  - Drafted with Claude from the project files, as #2 was. Section 6
    discloses the AI use.
  - Its numbers are October's (v1), labelled as such; the dataset counts
    are v1.1.
  - Due Fri 20 Nov 23:59 (two free late days). The course asks that Brian
    discuss it with Danni first: the 20 Nov meeting.
- ENGRFS was very slow on 19 Nov evening (a `stat` timed out; reads take
  minutes).

## Fri 13 Nov 2026

- **All 4 short tiles are re-downloaded** (Cascades finished at 01:01).
  OSM pages and GPX files now total **8.45 GB** of the 11 GB Brian
  approved, so about **2.5 GB** is left for the covariate refresh (lidar
  etc.). Check sizes before any download.
- The Cascades build (job 379940) has been running since 01:02. The finish
  step (job 379941: modes, variants, finalize and summary over the 16
  regions) starts by itself after it.
- **One-page brief for Danni, in plain words:**
  `meeting_plots/nov13_update/weekly_update_short.html` produces
  `Weekly_Update_9-13Nov_short.pdf`. Brian found the 3-page brief hard to
  follow, so this is the one to send.
  - Its chart shows the coarse-DEM check as terrain minus tags (unseen
    regions, additive model).
  - The values come from the unrounded `results/t3_coarse_dem/summary.csv`.
    The 10 m value is +1.25. The 3-page brief's +1.24 came from
    subtracting rounded table values.
- **The finish step failed at 02:12 and was rerun.** `t1_finalize` for
  Shenandoah hit a least-squares failure: 20 walking segments of one trace
  lie outside the DEM, so their slope is NaN. The data card's
  interval fits now drop slope-less segments, as `t1_variants` already
  does. The rerun (job 380467, `FROM=finalize`) finished at **13:18:
  FINISH DONE**.
- **T1 v1.1 (16 regions):**
  - 2,654 hiking traces and 2,586 outings, of which 1,867 are walking
    outings;
  - 284,711 walking segments and 4,623 walking hours;
  - pooled v0 4.30 km/h [4.23, 4.39], k 1.80.
  - October's 16 regions (v1 without the Bay Area) had 2,699 traces and
    4,585 h, so traces are down 1.7% and hours up 0.8%.
  - Table: `results/t1_summary/` on the cluster.
- **Next:** the covariate refresh for the new segments (refresh_all.sh,
  with UPGRADED = all 16 regions plus the missing steps). Check the
  download sizes against the ~2.5 GB left. Then the harness runs, learned
  Tobler, figures and tables.
- **Meeting with Danni (13 Nov, #137):**
  - Danni agreed to drop the Bay Area. Prof. Jacobs presents in Reykjavík.
  - Danni wants every implementation detail in Methods: architecture,
    learning rate, optimizer, parameters, pipeline. The cited inventory is
    `paper/IMPLEMENTATION_DETAILS.md`. There is no encoder–decoder; the
    only trained network is the learned-Tobler MLP. Brian writes the text.
  - Jonathan: the 2008–2016 OSM files have no timestamps. The timestamped
    crawl is the one we already read (Danni's ENGRFS copy). Open question
    to Jonathan: does the new `OSM_GPS_traces` folder hold timestamped
    traces our copy lacks?
- **Refresh phase 1** (`cluster/refresh_v11_prep.sh`, job 381231, started
  18:30):
  - October's combined data, covariates and results are archived to
    `data/archive/v1_2026-10_downstream`.
  - It then runs the steps that need no downloads: dem_quality,
    mode_check, combine, findings, terrain 5 m, land cover, context,
    coarse and Copernicus terrain.
  - Last, the size checks: new 1 m DEM cells, new lidar blocks
    (`cluster/v11_lidar_size.py`), and embeddings still to fetch.
    `t2_embed.py --reuse` copies October's value wherever a segment
    midpoint is unchanged.
  - Then phase 2 (downloads), within the ~2.5 GB left.
- **Methods gets the implementation details** (Brian's request, after
  Danni's).
  - Two paragraphs drafted by Claude, marked for Brian to rewrite:
    "Learned Tobler" (the MLP's layers, loss, Adam settings, early
    stopping, seeds), replacing the TODO, and "Implementation" (solvers,
    ridge penalty, tree settings, frozen embeddings, software, CPUs).
  - They pushed Fig. 3 to page 5. Fixed by defining Figs. 2 and 3 right
    after Table I in `results.tex` (no words changed).
  - Now 4 pages of content; the references spill onto page 5, which the
    kit allows.
  - `paper/main.pdf` is rebuilt. Tianyi's version stays in commit
    677064a. The numbers and figures are still October's (17 regions)
    until the v1.1 rerun.
- Brian has `paper/main.pdf` as the current draft (13 Nov build). It is the 10 Nov build,
  the same as Tianyi's; only comments have changed since.

## Thu 12 Nov 2026

- **Bay Area download paused at 19:04 (6.83 GB)** and then **dropped
  (#136, Brian's call)**. After 20 h only 37% of its area was done; 96% of
  the points were two car-logging accounts the builder throws away
  (sunnypilot 89%, dragonpilot 8%); finishing meant 10-20 GB more and 2-3
  days. It was 6% of hiking traces and 2.5% of walking hours. The dataset
  now has **16 regions, all from the same sources**. Its build and
  covariates moved to `data/archive/dropped/` on the cluster.
- **The 4 short tiles** (Front Range and Cascades: missing 2005-09 uploads;
  Shenandoah and San Gabriels: missing everything before ~mid-2023 that the
  crawl lacks) re-download now (job 379480, up to 11 GB in all). Quarters
  are rebuilt from the October pages where one real page still matches:
  in the San Gabriels ~230 pages so far.
- **Next:** their builds (submitted by the job), then
  `cluster/finish_rebuild_job.sh`, `refresh_all.sh` (covariates for new
  segments), the harness runs, new numbers (T1 v1.1), Fig 1 without the
  Bay Area dot.
- **Brian:** "17 regions" becomes 16 in `data.tex`, `discussion.tex` and
  `OUTLINE.md` (counts get updated after the rerun).
- **IGARSS 2027 paper kit is out** (found 12 Nov evening; posted Tue 10 Nov
  ~13:00 CST; the daily check missed it: the "Submit a Paper" button still
  says "Opens November", and this morning's runs failed on the network).
  `2027.ieeeigarss.org/papers/paper_kit.php`; LaTeX template
  `papers/PaperFormat/IGARSS2027LaTeXTemplate.zip` (1,080,825 bytes), Word
  `IG27_WordTemplate.zip` (44,421 bytes). **LaTeX template downloaded
  (Brian's OK, 12 Nov; sha256 f4f95328...)** into
  `paper/template_igarss2027/`: its .tex equals the 2026 one except the
  year in four lines, so `main.tex` needs no format change; its example PDF
  sets figure captions at 8 pt, as ours (so we follow the template, not
  the kit's "10-12 pt including captions" sentence). The kit also allows
  PDFs up to 15 MB (2026: 5 MB) and asks for no page numbers.
  Rules: full paper **4 pages excluding references**; fonts 10-12 pt
  "throughout the paper, including figure captions" (our captions are 8 pt,
  as in the 2026 template: check the 2027 one); the kit says papers are
  due **Sunday 10 Jan 2027**, the Important Dates page 11 Jan: plan for
  the 10th (target ~8 Jan). The daily kit-check task is paused.
- **Jonathan Lin answered Brian (Slack, 12 Nov 14:35):** the 2008-2016
  files are in `/storage1/fs1/jacobsn/Active/proj_mobility/OSM_GPX_PLANET`
  (from OSM's published GPS dump; planet.openstreetmap.org/gps/ has
  `gpx-planet-2013-04-09.tar.xz`, 21 GB), the 2016-2022 crawl in
  `.../user_jiayu.lin/OSM_data` (our ENGRFS copy: `/engrfs/project/jacobsn/
  OSM_data`); nothing after 2022; the lab's `mvrl/mobogen-datasets` repo
  can extend the crawl; careful with OSM rate limits (blacklisting).
  `/storage1` is not mounted on the ENGR cluster. Open: do those files keep
  the public traces' timestamps? If so they fill the crawl's 2008-2015 gap
  in every region (question 3 for Danni: add them after the 20 Nov draft).
- **4 tiles (22:00-23:30):** San Gabriels and Shenandoah downloaded and
  built/building (233 and 1,537 pages rebuilt from October's pages, 0.61
  and 0.53 GB); Front Range nearly done (899 pages reused, 0.02 GB);
  Cascades next. OSM total 8.10 GB of the 10 GB stop.
- **23:52:** Shenandoah built (23:44), Front Range downloaded (23:31, 9
  min) and building, Cascades downloading (its October pages reused too).
  Job 379830 (`cluster/chain_finish_job.sh`) waits for the download job,
  then submits `cluster/finish_rebuild_job.sh` to run after Cascades' new
  build succeeds. Next (Fri): the covariates for the rebuilt segments
  (check download sizes first: 11 GB cap), the harness and learned-Tobler
  runs, figures and the paper's numbers.
- **Weekly update for Danni (Fri 13 Nov meeting):**
  `meeting_plots/nov13_update/Weekly_Update_9-13Nov.pdf` (3 pages, from
  `weekly_update.html` with headless Chrome): the week, the Bay Area (what
  differed, the 96% car logs, the drop), the two fixes, the elevation
  check plot, the kit, travel, two questions (Bay Area OK? who presents
  in Reykjavik?).

## Wed 11 Nov 2026

- **Danni on Slack (08:36):** Fig 1 still shows the orange dot (the Bay
  Area, "lab only"). Her points: no notion of "lab only" vs "full
  download"; find out exactly what differs and make the regions the same;
  ask Jonathan Lin about anything his crawl is missing; if the API times
  out, improve the script.
- **What was different (#135):** the Bay Area was built from the lab crawl
  alone, so it had no anonymous uploads (OSM never lists them; only the API
  has them), nothing outside 2016-2022, and none of the uploads the crawl
  has no file for. Cause: the API gives up after 30 s on the Bay Area's
  0.25-degree tiles (freeways), even on page 0, and the October queue
  skipped the region instead of trying smaller boxes. Smaller boxes answer
  (Marin probe: 0.06 deg in 2.7 s, 0.12 deg in 9.7 s).
- **The crawl's own gaps** (all regions): no files for the 2008-2015 upload
  lists (1,031,004 uploads), none for ~15% of 2016-19 (57,291) and ~25% of
  2020-22 (395,646), nothing after 2022. Draft message to Jonathan written;
  Brian sends it.
- **Fix:** `t1_download.py` splits a box the API can't answer into
  quarters, again if needed, down to ~1 km (`cache/<region>/splits.json`);
  the builder reads the same boxes. Tested offline against a fake API.
  The builder's rejoining of anonymous pieces now also handles a recording
  that leaves a box and comes back: on the October White Mountains pages,
  147 -> 125 anonymous traces. So every region gets rebuilt by the same
  code.
- **Running on the cluster** (Brian's OK; stop and ask past 10 GB):
  - job 376724: OSM download for the Bay Area, then the 4 tiles the same
    timeout cut short (San Gabriels, Shenandoah, Front Range, Cascades);
    each finished region submits its own build. Round 1: the Bay Area's
    southwest tile came whole (97 pages); the other 8 tiles timed out on
    page 0 and were split.
  - job 376731: rebuild of the 12 other regions. October's builds are
    copied to `data/archive/t1_v1_2026-10`.
  - then: `cluster/finish_rebuild_job.sh` (modes, variants, data cards),
    `refresh_all.sh`, the harness runs, new numbers (T1 v1.1), paper and
    guide updated, frozen again.
- **Fig 1:** one color and a size key instead of the source colors.
- **Evening checks:** the 12-region rebuild finished at 21:15 with no
  failures. New vs October: fewer anonymous fragments (White Mountains
  147 -> 125 anonymous traces, hiking outings 218 -> 210), but trail
  segments almost unchanged (-0.1% to +1.6%).
- **Bay Area download fix (23:00):** a box can time out deep, on the page
  where its untimed points start (box r0_c1_q1 failed at page 369 of ~370
  every time), and its pages were then thrown away: 557 of the first 1,432
  pages. Now a split box's quarters are rebuilt from the pages it already
  has (the API orders a quarter's points like its parent's), checked
  against one real page (up to the order of points within one second,
  which the API doesn't fix), and handled right after the parent. Tested
  against the fake API; on restart 104 pages were rebuilt instead of
  downloaded. Job 376847 now (0.96 GB downloaded so far).
- **Brian:** reply to Danni (drafted); message Jonathan; in today's Data
  rewrite, drop the Bay Area "crawl only" sentence and the color sentence
  of the Fig 1 caption.

## Tue 10 Nov 2026

- **Real 30 m DEM results (#132)**, unseen regions (additive / trees):
  - Copernicus's slope is much noisier than the averaged grids' (r with
    our 5 m slope 0.85 vs 0.97), so the slope curve built from it is 4.9%
    worse (30 m averages: 1.0%).
  - On that slope, terrain from Copernicus adds +1.1 / +2.1 but tags add
    +1.7 / +2.0: terrain no longer beats tags (additive: tags ahead in 95%
    of draws; trees: a tie). Terrain wins in 7 and 11 of 17 regions.
  - Copernicus terrain on our 5 m slope: +0.9 / +1.5 (5 m terrain: +2.05 /
    +2.55).
  - Along trails Copernicus sits 1 m (San Gabriels) to 19 m (Olympic,
    Gorge) above the lidar ground: the forest canopy. Forest regions lose
    more (slope curve 5.3% worse vs 3.6% in open ones), but the loss does
    not follow canopy height region by region. The radar model is noisier
    everywhere; the worst are steep forested trails (Gorge 12%,
    Adirondacks 8%, Green Mountains 7%).
- **What it means:** terrain needs accurate bare-earth elevation, not fine
  resolution. 10 m loses nothing and 30 m averages keep most of the gain,
  but the global radar DEM loses the edge over tags.
- **Paper:** the Robustness sentence (decided) uses the averaged numbers.
  Brian said yes (10 Nov) to the Copernicus result as one Limits clause.
  He writes both: Results on Fri 13 / Mon 16, Discussion on Tue 17.
  Markers are in `results.tex` and `discussion.tex`. The rewrite guide has
  a new row in "New result", a new rewrite item and the numbers in the
  Robustness row.
- **2027 kit: not out yet.** The call for papers
  (2027.ieeeigarss.org/call_for_papers.php) says the portal opens 10 Nov
  and the paper kit and templates will be on it, but its "Submit a Paper"
  button still says "Opens November". It confirms the deadline (11 Jan
  2027) and 4 pages; it doesn't say whether references count.
  - Checked again at 00:24 CST (06:24 in Reykjavik), at Brian's request:
    still not online. Last year's addresses (`/papers/paper_kit.php`, the
    LaTeX and Word zips) give 404. The Important Dates page says the
    submission system goes online 10 Nov.
  - Checked at 09:00 CST (scheduled task) and 16:36 CST: still not
    online. "Submit a Paper" is still greyed out ("Opens November"), and
    last year's kit and template addresses still give 404.
  - Other dates there: Student Paper Competition and **travel support
    application deadlines also 11 Jan 2027**; acceptance 12 Mar;
    travel support decision 19 Mar; accepted-paper upload 30 Apr; the
    conference is 11-16 Jul 2027.
- **Brian read the model answers** to the Data warm-up quiz (sources, map
  matching, stops, outings, sparse traces, travel mode). At his request, a
  scheduled task quizzes him on map matching and sparse traces at 9 am on
  Wed 11 Nov, before he writes.
- **Kit check is now daily** (Brian, 10 Nov): the scheduled task
  `igarss-2027-kit-check` checks the portal at about 9:08 every morning
  until the kit is out. It downloads nothing; when it reports the kit,
  turn it off and ask Brian before the download.
- **Danni answered the author note** (Brian sent it in the Geo AI channel
  on 9 Nov; the reply came 10 Nov, 13:36): Danni is "Danielle Beaulieu"
  in author profiles, Prof. Jacobs goes on the paper, Danni's WashU email
  is fine, and no special acknowledgment is needed. `main.tex` now lists
  Brian Zhou, Danielle Beaulieu, Tianyi Gao and Nathan Jacobs in one
  shared WashU author block, and the Acknowledgment stays the AI-use
  disclosure (#133). Still 5 pages, and the text sits slightly higher.
  Brian then asked Danni in the thread whether Prof. Jacobs should get the
  20 Nov draft, and whether to enter the Student Paper Competition or apply
  for travel support (both due 11 Jan). He also asked Tianyi, who sent an
  email address for the author block and asked whether there is a draft
  to look at. Email addresses stay out of the repo for now. **Brian sent
  Tianyi the current PDF** (draft 0 in the template, 5 pages; the
  `paper/main.pdf` of commit 677064a), saying Claude drafted the text and
  that the rewritten draft comes Fri 20 Nov. Page references in Tianyi's
  feedback refer to that version (`git show 677064a:paper/main.pdf`).
- **Brian's answers (10 Nov, evening):**
  - Prof. Jacobs gets the draft on Fri 20 Nov, with Danni and Tianyi (the
    rewrite guide says so now).
  - All four email addresses are in. They stay out of the repo and go into
    `main.tex` at the final build in January (#133).
  - No travel support: Brian won't travel outside the US (#134). IGARSS
    2027 is in Reykjavík, so by last year's rules (2027's aren't posted)
    there is no Student Paper Competition entry (finalists must present in
    person), and a co-author or a proxy must present the paper there,
    presenting the slides or playing a recorded talk. A paper nobody
    presents is a "no show" and stays out of IEEE Xplore. An author must
    also register by 30 Apr. Open: who presents (ask Danni; acceptance is
    12 Mar).
- **Next:** Wed 11 Nov: the quiz, then Brian rewrites Data.

## Mon 9 Nov 2026

- **Status against the semester plan (Brian asked):** everything through
  week 12 is done.
  - Gate 2 (weeks 10-11): all four arms are in Table I (#95); a spread per
    segment was tested on all four and doesn't help (#98); learned Tobler
    has its own Student-t spread (#121). All five checks passed; Brian
    presented on 6 Nov.
  - T4 (week 12): the out-and-back pairs and Fig. 2, done 12 Oct.
  - Left: the full draft (week 13, Fri 20 Nov), then figures, polish and
    per-hiker effects (week 14).
- **Extra experiments brainstormed** (Brian asked whether to keep
  improving): (1) terrain from coarser elevation (10 m, 30 m); (2)
  Naismith's rule as a whole-hike baseline; (3) the Alps as a test region
  on another continent; (4) a per-hiker model; (5) a network on the raw
  elevation profile.
- **Claude's recommendation, and Brian said go:** finish the paper and
  add only (1).
  - Claude runs it on the cluster while Brian rewrites, with aspect and
    curvature (the plan's two untested terrain measures) in the same run.
  - It becomes one sentence in Robustness if it's clean by Fri 20 Nov;
    otherwise it goes into the final report.
  - (4) is for the CSE 5999 final report after 20 Nov, if Brian wants it;
    (3) and (5) wait until after submission; (2) is skipped.
- Brian's read-through comments are still not in the guide (checked again
  today).
- **Idea 1 started (#131):** the 5 m elevation grids averaged to 10 m and
  30 m; the same five terrain measures and the segment's slope are read
  from them, plus aspect and curvature at 5 m.
  - New: `t2_terrain_coarse.py`, `t3_harness.py --slope-from`,
    `cluster/coarse_job.sh`, `t3_coarse_summary.py`.
  - Checks passed. At 5 m the new code reproduces the old terrain numbers
    exactly (Green Mountains, 4,408 segments). The harness runs with a
    coarse slope swapped in. The summary script reproduces the paper's
    numbers (16 of 17 regions; terrain minus tags +0.7 to +2.2).
  - Ran on the cluster as one job (Slurm 372671; 8 CPUs, the class limit;
    30 min).
- **Idea 1 results (#131).** Unseen regions, terrain vs the slope curve
  from the same elevation data (additive / trees):
  - 5 m: +2.05 / +2.55. **10 m: +2.12 / +2.62, no loss.**
  - **30 m: +1.77 / +2.19**, about 85% of the 5 m gain. Terrain still
    beats tags (terrain minus tags +0.1 to +1.4, 98% of draws above 0)
    and wins in 12 of 17 regions (additive) and 14 of 17 (trees).
  - The coarser slope itself costs 1.0% at 30 m (0.5% at 10 m), so
    against the 5 m slope curve the 30 m terrain model scores +1.2.
  - Aspect and curvature add about 0.2 points to the paper's terrain,
    not clearly above zero (unseen +0.21 [-0.02, +0.38] additive).
  - Caveat: averaging changes only the resolution. A real 30 m DEM
    (Copernicus GLO-30: 40 tiles, 1.6 GB) also has radar and canopy
    errors.
- **Brian said yes to both:** the 30 m sentence goes in Robustness (he
  writes it; a marker is in `results.tex`), and the real-DEM check runs.
- **Real 30 m DEM (#132):** Copernicus GLO-30, 40 tiles, 1.6 GB, from the
  public AWS bucket to `cache/cop30/` on the cluster (0 failures).
  - Read with rasterio, because tifffile can't decode the tiles'
    compression. The tile extents check out against rasterio's.
  - Green Mountains test: along trails Copernicus sits about 8 m above
    the lidar ground (the forest canopy); its slope correlates 0.956
    with ours (30 m averages: 0.984).
  - Reference ready in `paper/refs.bib` (`copernicusdem`,
    doi:10.5270/ESA-c5d3d65); a test build formats it correctly.
  - Full run on the cluster (Slurm 373143).
- **Next:** the Copernicus results. Tue 10 Nov: the 2027 kit. Wed 11 Nov:
  Brian rewrites Data.

## Sun 8 Nov 2026

- **Paper in the official IGARSS template (#129)**, two days early at
  Brian's request. The 2027 kit only comes with the portal on Tue 10 Nov,
  so the paper uses the official 2026 kit (Brian approved the 1.1 MB
  download from 2026.ieeeigarss.org). It is the same IEEEtran class on A4,
  with the title in capitals, one block per author and natbib references.
  The section files did not change.
- **Deadline confirmed:** 11 Jan 2027 on the official Important Dates page
  (no time zone given).
- **References don't count** toward the 4 pages in the 2026 kit. The build
  is 5 pages: the main text ends on page 4 and the references run onto
  page 5, so about 0.4 page is free if the 2027 kit agrees.
- **Brian's two paper decisions (#130), three days early:** imagery gets
  one sentence, and learned Tobler is a Table I row beside Eq. (1).
  - The row is in Table I: +3.2 (+3.8) new hikes, +2.9 (+3.5) new 10 km
    squares, +3.0 (+3.4) unseen regions; brackets are its own spread.
  - Brian writes the Methods paragraph and the two Results sentences in
    his rewrite; comments in the .tex files mark where they go.
- **Stop rule decided (#123):** Brian said yes to the 5 Nov proposal.
  - The paper keeps its numbers (v1, the 60 s window rule) and says in
    one Limits clause that a hand check found the rule misses short
    stops.
  - The later data release (v2) uses the speed rule (< 0.5 km/h), which
    caught 6 of the 7 hand-labelled stops.
  - The 17-region run under the speed rule happens only if the mentors
    ask for it.
  - The data card, pipeline guide, README, next-steps table and rewrite
    guide no longer call the rule a draft or the decision open; a
    comment in `discussion.tex` marks where Brian's clause goes.
- **Slack note for Danni drafted** (Brian asked; he sends it): the author
  order and whether Prof. Jacobs is on the paper, each author's email,
  ORCID and affiliation for the template's author block, and any grant
  to acknowledge. The answers go into `paper/main.tex`.
- **Next:** Tue 10 Nov, compare with the 2027 kit; Brian reads the whole
  draft once. Then he rewrites Data (Wed 11) and Methods (Thu 12).

## Sat 7 Nov 2026

- **Chip check done (#128).** Brian labelled all 20 Track B chips on the
  new online sheet, "Trail Chip Check" (`chip_check/trail_chip_check.html`,
  a private claude.ai page that saves each click). The local sheet had lost
  two passes when the app stopped its preview server.
  - The trail shows in 7 chips; trees or shadow hide it in 10; 3 are
    unclear.
  - All 6 eastern chips are hidden; all 3 San Gabriels chips show it.
  - Where the trail shows, the GPS line runs beside it in 6 of 7. This
    doesn't change Track B, since the whole 96 m chip is averaged.
  - Labels: `travel-speed-gate1/results/t3_imagery/chip_labels_brian.csv`.
- **Rewrite guide:** the Discussion note "under forest, the photo often
  can't see the trail at all" now gives the count.
- **Next (plan):** Tue 10 Nov, the paper moves to the IGARSS template, and
  Claude confirms the deadline (10 or 11 Jan) and whether references count
  toward the 4 pages. Wed 11 Nov, Brian decides imagery and learned Tobler,
  then rewrites Data.

## Fri 6 Nov 2026

- **Gate 2 meeting day.** Brian presents the five checks (all pass) and his
  imagery plan, and asks for advice. The brief now includes the Track A
  result.
- **Imagery for the models.** `t3_export_naip_clay.py` (ENGR) put the Clay
  embeddings in the exercise table's row order: 250,867 of 289,679 rows.
  The rest are Olympic and the North Shore, as planned. It was copied to
  the Mac's `cache/exercise/` (0.6 GB, not in git).
- **Track A result (#125): imagery helps inside known regions, not in new
  ones.**
  - New hikes +1.03 [+0.35, +1.71].
  - New 10 km squares +0.65 [+0.13, +1.18].
  - Unseen regions +0.19 [−0.77, +1.19].
  - Unseen regions + hikers +0.37 [−0.79, +1.22].
  - Learned Tobler, unseen regions: +0.44 [−0.67, +1.20].
  - The success rule is not met; it is the AlphaEarth pattern.
- **Brian's exercise set up:** `exercises/week12_imagery/`. Four TODOs add
  imagery to learned Tobler; the checkpoints are in the README.
- **Brian chose Track B** (#126): photos centred on the trail, embedded
  with the Satlas aerial model.
  - Cluster set-up: CPU PyTorch 2.15 and the Satlas package; the 504 MB
    Satlas weights in `models/satlas/`.
  - 164,415 trail spots (25 m grid) in 16 regions, each matched to its
    newest NAIP photo on Planetary Computer: 807 photos, 2021–2023.
  - Slurm array 363948: 16 region tasks, about 6.6 chips/s each.
- **Brian's sanity check:** `chip_check/chip_check.html`, served from the
  browser pane as "chip-check". It shows 20 random chips with the matched
  trail in red; does each one show the trail? Answers save as he clicks.
- **Next:** when the array finishes, put the Satlas numbers into the
  modeling table, then run the five setups (trees and learned Tobler)
  under the same success rule.
- **Track B result (#127): the same as Track A.**
  - All 16 regions were embedded (the second run, after the token fix).
    `shell3` was unreachable off campus, so the follow-up ran through
    `shell2` (same host key).
  - Trees, gain over terrain: new hikes +1.01 [+0.57, +1.44]; unseen
    regions +0.16 [−0.24, +0.57]; unseen regions + hikers −0.09
    [−0.79, +0.46].
  - Learned Tobler, unseen regions: −0.01 [−0.52, +0.34].
  - Imagery, landscape-scale or trail-centred, helps only where the model
    has been; only terrain carries over. The weekly update PDF and doc now
    show this result.
- **Paper rewrite guide** (Claude Doc, "Paper Rewrite Guide (IGARSS 2027)"): for each section of the paper it
  gives what the section must say, the key numbers, and the reader questions. It also lists what changed since
  draft 0 (learned Tobler, imagery A/B, the stop check) and a day-by-day plan from Tue 10 Nov (template) to
  Fri 20 Nov (full draft in Brian's words).
- **Week-12 exercise filled at Brian's request** (drafted with Claude, with
  a plain-words answer for each TODO). Run on the Mac, it reproduces the
  checkpoint exactly: terrain +3.37%, terrain + imagery +3.81%, gain
  +0.44 [−0.67, +1.20].
- **Weekly update PDF for Danni:**
  `meeting_plots/nov6_gate2/Weekly_Update_2-6Nov.pdf`, 4 pages, printed
  from `weekly_update.html` with headless Chrome. There is also an editable
  Claude Doc. Track B's first run lost 9 regions to expiring Planetary
  Computer tokens (they last ~15 min); fixed in `t3_naip_satlas.py`
  (renewal from msft:expiry, retries, saving parts) and resubmitted as
  Slurm 363966.

## Thu 5 Nov 2026

- **Danni asked for no changes** after the 2 Nov meeting.
- **Track A checked before Gate 2** (bucket listings only, nothing
  downloaded; `docs/T3_naip_imagery_design.md`, "Coverage, checked 5 Nov"):
  - Clay's NAIP embeddings cover all 13 states we need, at 60 cm,
    in 2019–2021.
  - Washington's 2021 set is incomplete: the Cascades and the Gorge fill
    in from 2019.
  - **Olympic exists only as 2017 at 1 m**, so Track A is recommended on
    15 regions, with Olympic back in Track B.
  - The Gate 2 brief is updated to match.
- **Stop-check sheet reopened** for Brian's second pass.
  - His first try at the second pass was lost. The app closed the sheet
    overnight before Claude read the answers, and the sheet kept them only
    in the open page.
  - The sheet now saves every click in the browser, so a closed or
    reloaded page keeps the answers (tested). Brian redoes the second pass.
- **Stop check done** (second pass: 7 stopped, 12 moving, 1 can't tell;
  decision #123):
  - The dataset's rule (60 s ending < 10 m away) catches 1 of the 7 stops,
    because it cannot see stops under a minute.
  - A plain speed rule (< 0.5 km/h) catches 6 of 7 and agrees on 13 of 19.
  - In the White Mountains the switch barely moves the curve: peak speed
    4.23 → 4.13 km/h.
  - Proposed: keep the paper's numbers, state the check as a limit, and
    use the speed rule in the data release. Brian decides; it is in the
    brief.
- **Brian's call: the decisions are his** (independent study; Danni
  advises). Imagery goes ahead now instead of waiting for Gate 2 (#124).
  The brief now frames Friday as an update plus advice.
- **Explainer page for Brian:** "The Two Gates", an artifact with a
  timeline, the two gates side by side, how they connect, Gate 2's five
  checks and a skill chart.
- **Track A manifest:** every walking segment's midpoint mapped to its NAIP
  tile on ENGR. That gives 754 tiles in 15 regions, each with a 60 cm Clay
  file from 2018–2021: 754 files, 6.05 GB
  (`travel-speed-gate1/results/t3_naip/clay_manifest.csv`).
- **Clay download done** (Brian approved: 754 files, 6.05 GB, onto ENGR
  only).
  - `t3_naip_clay_download.py` (Slurm 363903) fetched all 754 files with
    none failed: 5.7 GB in `cache/naip_clay/`.
  - Each file is chips of about 155 m: a longitude/latitude WKB outline
    plus 1,024 numbers.
- **Segment-to-chip join** (`t3_naip_clay_join.py`, Slurm 363911): each
  of the 251,615 walking segments in the 15 regions takes the chip under
  its midpoint.
  - Final run (3 min): all 251,615 segments joined, no files missing.
    Every midpoint is within 108 m of its chip's centre (median 61 m),
    i.e. inside the chip.
  - Output: `data/t3/naip_clay_index.parquet` and `naip_clay_emb.npy`
    (float16).
- **Next:** imagery columns for the models, with PCA to 16 fitted per fold
  on training rows. Then the five setups for the trees and learned Tobler:
  imagery alone, and terrain + imagery.

## Wed 4 Nov 2026

- **Mon 2 Nov meeting with Danni** (the learned-Tobler architecture
  review) went well, Brian reports.
- **Gate 2 brief for Fri 6 Nov:** a Claude Doc, "Gate 2 Meeting Brief
  (Fri 6 Nov)". It has:
  - the five Gate 2 boxes, each with our answer and its number;
  - the four imagery decisions to ask the mentors for, each with our
    recommendation;
  - the NAIP plan in plain words;
  - a 2-minute opening script and likely questions;
  - a flow drawing of week 12.
- **Stop-check sheet reopened** in the app's browser pane for Brian's
  second pass.
- **Next:**
  - the second pass of the stop check (Brian; Claude scores it);
  - Gate 2 on Fri 6 Nov;
  - week 12 imagery (Track A) if the mentors say go.

## Sun 1 Nov 2026

- **The Friday meeting moved to Mon 2 Nov.** Danni and Brian will review
  the learned-Tobler architecture together. To prepare, Claude wrote a
  12-section study guide in plain words (a Claude Doc). It walks through
  the setup spec box by box and includes likely questions with answers and
  a 2-minute script.
- **CSE 5999 Progress Report #2:** `progress_report_2/` (CVPR template,
  4 pages, 14 references).
  - Drafted with Claude from the project files on the last free late day
    (it was due 30 Oct).
  - Section 6 discloses the AI use.
  - The course asks students to discuss the report with their mentor
    before submitting; Brian will do that with Danni on 2 Nov.
- **Next:**
  - the 2 Nov meeting;
  - the second pass of the stop check;
  - Gate 2 on Fri 6 Nov.

## Thu 29 Oct 2026

- **Learned-Tobler setup spec** (Danni asked on Slack for the exact
  architecture and setup behind the results): a 7-page doc,
  `meeting_plots/oct30_update/LearnedTobler_setup.pdf`. It covers:
  - an architecture diagram and the model equation;
  - the five outputs, with constraints and starting values;
  - the 12 terrain inputs and their preprocessing (19 inputs, 1,861 weights);
  - training (fit/stop/cal roles, Student-t loss, Adam, early stopping, seeds);
  - the five test setups, both scorings, the bootstrap and the trees
    baseline settings;
  - the results, and how to reproduce them (commands and versions).

## Wed 28 Oct 2026

- **Stop-check sheet opened for Brian** in the app's browser pane (served
  from `stop_check/` by `.claude/launch.json`). First pass back: 17 of 20
  answered (2, 4, 9 blank). Not scored yet: Brian is doing a second, careful
  pass first, since the paper cites the agreement rate (#113).
- **Data check: why terrain values blow up** (decision #122). 1,065 walking
  segments (0.37%) have a 5 m pitch steeper than 45°, at fixed spots
  (cliff-edge viewpoints, stairways), and hidden climbing is exponential
  in grade, so it reaches 1.4e8. Not a code bug. The paper's binned and
  tree models are unaffected; learned Tobler is protected by the input
  clip (#121). Fix planned for the data release: cap 5 m pitches at ±1.0
  and flag those segments.
- **Slack update prepared** (Brian asked). In `meeting_plots/oct30_update/`:
  - the Gate 2 write-up as a PDF; it now ends with a GitHub paths section
    instead of the mentor questions, and keeps a one-line AI-assistance note;
  - paper draft 0 (`IGARSS2027_draft0.pdf`): the red notes are removed, the
    authors are Brian Zhou, Danni Beaulieu, Tianyi Gao, and an Acknowledgment
    now discloses the AI assistance, as IEEE requires;
  - the steppiness figure.

## Mon 26 Oct 2026

- **Week 10 started: Tobler with learned constants, TODO 1 (the model)**
  (`travel-speed-gate1/exercises/week10_learned_tobler/learned_tobler.py`).
  A small network (two hidden layers of 32, SiLU) maps the 12 terrain
  covariates (plus missing flags) to each segment's a, k_up, k_down
  (softplus), s0 and log_sigma; e stays the reference's. The last layer
  starts with zero weights and the reference constants as biases, so the
  untrained model is the reference curve: on outing5 it matches to ≤ 3e-7
  in all five folds. Claude filled the blanks at Brian's request.
- **TODO 2 (the loss):** mean Student-t negative log-likelihood (nu = 5) of
  the log speeds, centre = the curve with each segment's constants, spread
  = exp(log_sigma). Before training it equals the reference curve's loss on
  the stop rows to five decimals in every fold (0.525, 0.465, 0.443, 0.494,
  0.508). The starting spread is too wide for a Student-t: in fold 0 the
  spread alone would take the loss to ~0.497, so only the drop below that
  is terrain. Blanks filled by Claude at Brian's request.
- **TODO 3 (training):** Adam on mini-batches of the fit rows (2,048, lr
  1e-3); early stopping on the stop rows (patience 5), keeping the best
  weights; test rows untouched. All five outing5 folds in ~12 s on the
  laptop CPU: 13–23 passes, stop loss e.g. 0.525 → 0.457 in fold 0 (the
  spread alone gets ~0.497, so terrain does the rest). Each segment now
  gets its own constants: k_up ~2.0–2.85 and peak speed ~3.6–4.6 km/h
  (10th–90th percentile) instead of 2.6 and 4.2 for all.
  - Reproducibility fix: PyTorch starts from a random seed, so fold 0's
    starting weights changed every run; the model is now seeded before it
    is built and runs are identical. Across starting seeds the loss barely
    moves (~0.001) but the k_up range shifts by ~0.1, so week 11's k(x)
    plots should average a few seeds.
  Blanks filled by Claude at Brian's request.
- **TODO 4 (scoring) — first Gate 2 numbers (new hikes, one seed;
  decision #120):** scored the harness's way the learned-Tobler model gets
  **+3.12%** CRPS skill vs the slope curve, level with boosted trees on the
  same 12 terrain covariates (+3.22%, 95% interval 2.8–3.7) and well above
  the additive model (+2.21%). With its own per-segment Student-t spread:
  **+3.67%**, and its 90% ranges hold 88.7–90.3% of test segments.
  Week 11: the other four splits, intervals, several seeds.
- **Week 11 runs prepared** (Brian asked): `run_all.py` trains the model on
  all five splits × seeds 0–2 and refits the harness's trees (gbm_rs) on
  the same folds, saving per-segment scores to `cache/t3_learned/`;
  `gate2_summary.py` gives skills, bootstrap intervals (the harness's
  units) and paired learned − trees differences. scikit-learn 1.9.1
  installed on the Mac for the trees (8.3 MB wheel, the cluster's
  version; added to requirements.txt). Smoke test on outing5, seed 0: the
  trees reproduce the harness exactly (+3.22%); learned (a) − trees −0.11
  [−0.30, +0.05] (a tie), (b) − trees +0.45 [+0.04, +0.86]. The full run
  (~10–15 min on the laptop) is ready for week 11; README has the Gate 2
  checklist.
- **Week 11 runs done early** (Brian: "run it now"; decision #121). The
  first full run exposed elevation glitches (hidden_grade up to 524 SD
  from its mean) that the network extrapolated into absurd values; fixed
  by clipping its inputs to the training rows' 0.1st–99.9th percentiles,
  then rerun clean (~6 min). Skill vs the slope curve, trees / learned
  Tobler (a) / (b): new hikes +3.22 / +3.19 / +3.77; new hikers +3.19 /
  +3.07 / +3.36; new squares +2.83 / +2.90 / +3.50; unseen regions +2.79 /
  +3.01 / +3.37; unseen regions and hikers +2.42 / +2.55 / +3.05.
  - (a) ties the trees in every split.
  - (b) beats them on new hikes, new squares and unseen regions (intervals
    above zero).
  - Its own 90% ranges hold 89.4–89.9% of test segments.
  - In unseen regions it beats the trees in 13 of 17 regions.
  Left for week 11: Brian's k(x) / v0(x) plots and the Gate 2 write-up for
  6 Nov.
- **Week 11 plot set up** (Brian asked): `plot_constants.py`, three blanks,
  learned constants vs steppiness in unseen regions (loro, seeds
  averaged). Smoothest to steppiest decile: peak 4.46 → 3.55 km/h, k up
  2.63 → 2.11, k down 1.93 → 2.18 (peaks ~2.37 in deciles 7–8).
  Blanks filled by Claude at Brian's request; `fig_constants.png` drawn; the
  write-up sentence drafted with Claude (in the script).
- **Gate 2 write-up drafted** (Brian asked) as a private Claude Doc,
  https://claude.ai/artifact/CibPvHq7PzBePj1VLEvLeu: summary, setup, the five
  boxes (status dropdowns), learned Tobler vs trees (paired-difference chart
  and table), the steppiness figure, how the model works, caveats, next steps
  and questions for Danni and Tianyi, and an AI-assistance disclosure.
  Brian edits it and shares it before 6 Nov.
- **Week 12 imagery plan** (Brian asked): `docs/T3_naip_imagery_design.md`,
  for the go/no-go on 6 Nov; nothing downloaded. Checked today:
  - NAIP on Planetary Computer covers all 16 US regions (latest 2021–2023;
    0.6 m, 0.3 m in NH/VT/CO 2023), as tiled COGs (512 px tiles of ~1 MB),
    so only the tiles along trails need reading.
  - The 16 regions have 173,444 unique 25 m trail spots, ~24,000 tiles of
    307 m and ~805 quarter quads.
  - Clay v1.5 has precomputed NAIP embeddings (2010–2021, 154 m chips, CC-BY),
    about 6.5 GB for our quads.
  - Encoders: Satlas aerial Swin-B (open, ODC-BY); DINOv3 SAT ViT-L (gated,
    Brian would accept Meta's license).
  - Plan: Track A (Clay, 1–2 days) first, then Track B (96 m trail-centred
    chips + frozen encoder, ~25–35 GB of reads) if it's promising.

## Sun 25 Oct 2026

- **Week 9 log-linear diagnostic** (plan week 9; `travel-speed-gate1/
  exercises/week09_loglinear/`): TODOs 1–3 done together (Claude filled
  the blanks at Brian's request); `fig_loglinear.png`. Median log speed vs
  |slope + 0.05| is not Tobler's straight line: the top is flat (fastest
  bin −0.5% slope, 4.26 km/h vs Tobler's 6 at −5%). Past it, both sides
  fall at about −2.35 (Tobler −3.5); the downhill side sits ~5% lower.
  Real hikers match Tobler near ±15–20% grades and are faster than it on
  the steepest bins. TODO 4's four sentences drafted by Claude at Brian's
  request (in the script, marked as drafted with Claude).

## Fri 23 Oct 2026

- **Lab deck: plain-words speaker notes** for slides 2–7 (Brian asked, one
  slide at a time), each with short answers to likely follow-ups. Slide 6's
  chart now names its zero line ("slope alone"). The PDF backup predates
  that change: Brian had the deck open in PowerPoint, so it wasn't
  re-exported.
- **Q&A sheet corrected:** "2–3% sounds small" had said most of the
  leftover variation is the person and the day, but only ~26% is between
  hikes (`results/t1_findings/numbers.json`); and the cut-details list had
  the tag numbers swapped (+0.9% additive / +0.4% trees). Added answers on
  what terrain is, why tags don't carry over, and whether terrain's lead
  is real.
- **Lab deck simplified for a 5–6 min talk plus 4 min of questions**
  (Brian asked): one message per slide, at most two numbers each. The
  details moved to the speaker notes and to `QA_prep.md` ("Cut from the
  slides"). `make_assets.py` draws three new slide-sized charts with large
  type: speed vs slope (real hikers vs Tobler), terrain vs tags in each
  held-out region, and a map of the 17 regions (circle area = walking
  hours).
  - Removed: the tag-coverage bar chart, the four prior-work cards, the
    downhill panel and its stat, the nine-model bar chart, and the T1–T4
    chips.
  - The scripted notes are about 580 words: ~4 min at 150 words a minute,
    ~5 min with pauses.
  - Validated, rendered in PowerPoint; PDF backup updated.

- **Lab meeting held** (Prof. Jacobs' lab, afternoon); feedback to be
  logged when Brian shares it (the encoder question for week 12).
- **Explainer: section 14 removed** (Brian asked, before sharing the link
  with Danni): his to-do list, the 16 Oct questions for the mentors and
  the "if a mentor asks" answers. The Glossary is now section 14. Rebuilt
  from `docs/explainer_template.html` and republished to the same private
  link (version 3); nothing else on the page changed.

## Thu 22 Oct 2026

- **Lab-meeting deck for 23 Oct** (Prof. Jacobs' lab meeting; Brian asked):
  `meeting_plots/oct23_lab/Zhou_LabMeeting_23Oct.pptx` (+ PDF), 7 slides for
  ~5 min following Dan's outline (problem, prior work, goal, what's done,
  findings, next steps), speaker notes on every slide. Built by
  `build_deck.js` (pptxgenjs 3.12.0, installed locally) from the paper's
  figures, a native chart of sac_scale coverage, and Mt Washington contours
  from the 1 m lidar cells (`make_assets.py`); checked with the PPTX
  validator and a render in PowerPoint.
- **Lab-meeting Q&A sheet** (`meeting_plots/oct23_lab/QA_prep.md`): twelve
  likely questions with short answers. Checked one new fact for it: plain
  RMSE tells the same story as CRPS (unseen regions: terrain −2.1 / −3.1%,
  tags −0.7%, Tobler +12.7% vs the slope curve).
- **Re-paced to the semester plan** (decision #117, Brian's call): we are
  in plan week 9; draft 0 of the paper is five weeks early and becomes the
  safety net. The rest follows the plan's schedule, with Brian doing more
  of the hands-on work (`docs/NEXT_STEPS.md` §7).
- **Week 9 exercise set up for Brian:** the plan's log-linear diagnostic
  (`travel-speed-gate1/exercises/week09_loglinear/`: README + starter
  script; data = a de-identified table of the 289,679 walking segments in
  `cache/exercise/`, not in git). His "one plot" for the 23 Oct meeting.
- **Weeks 10–11 design:** `docs/T3_learned_tobler_design.md`: Tobler with
  constants learned from the covariates plus a Student-t variance head,
  scored on the harness's folds against boosted trees (Gate 2's last box).
  Brian builds it in PyTorch.
- **PyTorch 2.14.1 installed** in the Mac's `.venv` (Brian asked; 127 MB
  from the Python package index). The Apple GPU (MPS) works, and a test fit
  recovered Tobler's v0 and k from synthetic data.
- Meeting brief updated (the week-9 plot, the re-paced plan).
- **Week 10 prepared** (Claude's side of T3): the harness can now save its
  exact folds (`--save-folds`; the reruns reproduce Table I to 5e-14);
  `t3_export_table.py` writes a de-identified modeling table to
  `cache/exercise/` (289,679 segments, 16 covariates, five splits' folds,
  per-fold fit/stop/cal outings, integer hiker ids); `t3_scoring.py` holds
  the harness's CRPS plus Gaussian / Student-t closed forms and a torch
  loss, all checked against 1M-sample brute force; Brian's starter
  (`exercises/week10_learned_tobler/`) reproduces Table I's baseline on all
  five splits to ~1e-12.
- **Bug found and fixed** (decision #118): one hike built in two regions
  shared 363 segment ids, so 363 Gorge segments carried Cascades terrain.
  The join is now on (region, segment id). Rerun measured the effect:
  every number moves ≤ 0.06 points, no conclusion changes; the paper keeps
  its frozen numbers.
- **Understory in three height layers** (plan T2 item, Campbell et al.
  2018; decision #119): computed for all 15 lidar regions from the cached
  point clouds (no downloads). The layers add nothing beyond STRIDE's
  single band (unseen regions +0.03 / +0.01 points), so "lidar vegetation
  adds little" holds with the plan's fuller measure. T2 item closed.
- **Slack note for Danni drafted** (Brian asked): a plain-words walk-through
  of the explainer's "What we've found" figures for Brian to send.
- **Explainer refreshed** before Brian shares it: Finding 7 ("winter isn't
  slower") replaced by the weather result (heat −3%, snow on the ground −4%,
  no gain in new regions); Finding 3's caption ~24% → ~23%. Brian's
  screenshots came from an older copy of the page (the current one already
  had the final numbers: ×1.08 / 1.17 / 1.22 / 1.23, peak 4.31 km/h).
- **Explainer published as a private link** (Brian asked):
  https://claude.ai/artifact/3s5rKBVbtfrbdx5F84S7RK, named "Hiking Speed
  Study"; dark mode now also follows a viewer's explicit theme choice.
  Danni can open it once Brian shares it from the page's Share menu.

## Wed 21 Oct 2026

- **16 Oct meeting with Danni went well.** She said to keep going and do
  whatever is needed next.
- **T1 v2 test, distance along the trail** (decision #109,
  `t1_route_check.py`, White Mountains): measuring distance along the
  trail between matched GPS points removes the corner-cutting loss of
  sparse traces (thinned to 30 s: 99.8% of the full distance kept, vs
  97.4% with straight lines). It would add only 0.6–1.7% distance to most
  traces, so no full rebuild for this alone; a sensitivity check comes
  next.
- **Along-trail distance in all 17 regions** (decision #110): the fix works
  everywhere (thinned to 30 s: 99.3–100.5% of the distance kept, vs
  93.5–97.7% with straight lines). Even dense traces lose 1–3% to straight
  lines on winding trails, so a T1 v2 would raise speeds ~1–3%. Plan: one
  v2 rebuild together with the stop-rule decision from Brian's stop-check
  sheet, then a numbers freeze for the paper.
- **Lidar understory, White Mountains:** Brian approved the ~12 GB download.
  `t2_lidarveg.py` rewritten for it (8 blocks in parallel with an on-disk
  cache, a buffer grid then a KD-tree to find trail points, ground height
  from the 6 nearest ground returns, per-project checkpoints); a 1,500-
  segment pilot ran in under a minute with plausible values. STRIDE's full
  model, with its density term, added to the harness.
- **Lidar vegetation result, White Mountains** (decision #111): the full run
  took 46 min (7.5 GB). Within the same hike, the densest understory fifth
  is 7.5% slower and the sparsest 6% faster, even at similar steppiness.
  Added to terrain it improves predictions in new 10 km squares (+3.6% →
  +5.0%; about +1 point beyond terrain and elevation together), less for
  new hikers. STRIDE's published density term badly over-penalises trails
  (−37%).
- **Lidar vegetation in 15 regions** (decision #112; Brian approved option B,
  all 14 remaining regions with point clouds; 72 GB in total on ENGR, 4
  parallel jobs, ~1 h): it **does not transfer**. In unseen regions it adds
  +0.2 points to terrain (interval −0.2 to +0.5), helping in 9 of 15
  regions; even among the 7 eastern forests, +0.4 (−0.4 to +1.5). Like the
  satellite embeddings, it knows places. Of everything tested, only terrain
  transfers. STRIDE's density term: −18% → −35% in all 15 regions.
- **Numbers frozen on T1 v1** (decision #113): no v2 rebuild before the
  paper. Along-trail distance (~1–3% faster speeds, the same for every
  model) goes into the paper's limits; Brian's stop-check sheet now
  validates the stop rule rather than tuning it. A v2 can come with a data
  release later.
- **Paper fits 4 pages** with the TODO notes, references included, half a
  column to spare. The skill chart and the per-region chart are now one
  figure across both columns (Fig. 3); the whole-hike times and the trail
  map are one sentence each (figures kept); Table I has a lidar vegetation
  row.
- **Check:** 2 of 1,992 walking outings cross from one region into the
  next (0.5% of segments, decision #114); too few to matter.
- **Introduction drafted by Claude** (Brian asked), marked for rewriting
  like Data and Methods: why walking time matters and Tobler; what
  crowdsourced GPS and covariate models found; the gap (no test in unseen
  regions; tags vs remote sensing); three contributions with the headline
  numbers. Three new references (firefighter escape routes, personal
  accessibility, the lab's probabilistic traffic model). Still 4 pages.
- **Results and Discussion drafted by Claude** (Brian asked), marked for
  rewriting like the other drafts. Every number re-checked against the
  harness outputs and the decision log (e.g. Tobler worse in all 17
  regions; 90% intervals cover ~89% for every model; Tobler 21% too fast
  within ±10% grade, 18% too slow above 25%). Wording kept to what the
  tests show (why tags fail; weather). To stay at 4 pages including
  references (older IGARSS kits count them), Fig. 2 and Fig. 3 are a little
  shorter and the drafts were tightened; Fig. 2b's legend no longer covers
  Tobler's line and Fig. 3a's cut-bar labels are readable. Every section is
  now drafted; the abstract is left for Brian.
- **Abstract drafted by Claude** (Brian asked; ~145 words, marked for
  rewriting). To keep 4 pages: the Introduction's sentence of side findings
  went (the abstract carries them) and a few lines were tightened. Methods
  now defines the lidar vegetation inputs that Table I and the Results
  report (group f: understory density, canopy cover and height within 3 m
  of the path, 15 regions), which it had missed.
- **Next steps** (`Meeting_Prep_Oct23.md`): we are ~5 weeks ahead of the
  plan (full draft was due 27 Nov; Gate 2 answered early), so the mentors'
  review moves from December to now. Brian sends the draft (email draft in
  the brief), does the stop-check sheet and starts rewriting; questions for
  Friday: authors, Student Paper Competition, data release, theme, title,
  the freeze (#113), review timeline.
- **IGARSS 2027 call for papers checked:** full 4-page papers only for IEEE
  Xplore and the Student Paper Competition; papers, the competition and
  travel support all due 11 Jan; decisions 12 Mar; conference 11–16 Jul.
  Themes SP.6 / SP.5 / L.7 fit. The reference rule comes with the paper kit
  (10 Nov). Three reference titles fixed (capitals in 3D Elevation Program,
  National Land Cover Database, North America).
- **Independent check of the draft** (decision #115): a fresh Claude
  reviewer read the paper against the results; every point was re-verified
  in the code and result files before changing anything. Main fixes: "new
  hikers" → "new hikes" (that split holds out outings, not people); "tags
  do not transfer" → "transfer less well" (additive tags keep two thirds of
  their gain); lidar vegetation adds ~+0.2 everywhere, not "only within a
  region" (that was a one-region result); 14 of 17 regions with trees;
  match rate 85–99% by region; Eq. (1) coefficients printed; Table I cell
  +0.4 → +0.3. Paper still 4 pages (travel-mode result and one reference
  cut). Brief, outline and explainer updated to match.
- **New hikers, and unseen regions with unseen hikers** (decision #116):
  47 uploaders walked in several regions (24% of segments), so the
  headline test could keep a held-out region's hikers in training. Two new
  tests on the cluster (10 min): holding out whole uploaders changes almost
  nothing (terrain +2.2 / +3.2, tags +1.3 / +1.5); leaving out a region
  together with everyone who hiked there (0.1–8.5% of the training data)
  lowers every model a little and tags most (terrain +1.8 / +2.4, tags
  +0.5 / −0.4; terrain above tags in every draw). The paper now says the
  result holds for regions and hikers the model never saw; still 4 pages.

## Mon 12 Oct 2026

- **Overnight refresh on the complete T1** (00:00–02:34, decision #95):
  rebuilt the combined dataset, checks, all covariates and all 8 harness
  runs.
- **Final unseen-region scores** (CRPS skill vs our refitted slope curve):
  - Tobler −12.5%; Campbell −0.5%; STRIDE −16.8%.
  - Tags +0.9% / +0.4%.
  - **Terrain +2.1% / +2.8%**, beating tags in 16 of 17 regions.
  - Embeddings +1.1%; terrain + embeddings +2.6% / +2.8%; with tags too,
    up to +3.9%.
  - Personal pace + terrain +10.7% / +11.6%.
- **Whole-hike time** (median error): 13.6% (slope) → 13.0% (+ terrain) →
  10.0% (+ personal pace) → 9.6% (+ personal pace + terrain).
- **Terrain formula:** smooth trails 4.60 km/h, steppy ones 3.84 km/h;
  +1.0% in unseen regions with 5 numbers.
- Paper figures, explainer, outline and the 16 Oct brief now use these
  numbers.
- **Speed by travel mode** (T4, decision #96):
  - walking 4.31 km/h, running 10.8, bike/ski 18.0 (peak speeds);
  - bikes are much more slope-sensitive (k 4.6 vs 1.8);
  - the bike-to-walk ratio falls from ~4× on descents to ~1.6× on climbs,
    so a constant mode multiplier (Tobler's approach) fails for bikes;
    runners stay ~2.5×.
- **Uncertainty that depends on terrain** (decision #98): no gain over a
  fixed spread in log speed; ranges are already honest (~89% in 90%
  ranges).
- **Lidar understory pilot sized, not run** (decision #97): reader built
  for USGS point clouds on AWS. The White Mountains alone needs ~12 GB,
  and a small pilot has too few hikes. Question for Danni on 16 Oct.
- **Pace on every trail** (decision #99,
  `results/t4_trail_map/fig_wm_pace.png`):
  - The terrain function, trained on the other 16 regions, predicts pace on
    all 3,369 km of White Mountains trail, 77% of which nobody in our data
    walked.
  - Median 15.2 min/km vs Tobler's 12.8.
  - Tobler is too fast on gentle trails and too slow on steep ones.
- **Paper skeleton** (`paper/main.tex`, compiles to 4 pages): IEEE two-column
  stand-in template, section files with the points to make (TODO notes),
  Table I with the final numbers, the figures, checked references. The
  prose is Brian's.
- **De-identified copy of the dataset** ready on the cluster (decision #100;
  not published; needs the mentors' license decision).
- **Fig. 1 for the paper** (`paper/figures/fig_map.png`): the 17 regions on a
  US/Canada map (Natural Earth outlines), circle area = walking hours, with
  an inset of the White Mountains' segments colored by speed. Wired into
  the paper (still 4 pages).
- **Explainer updated** (`Project_Explainer.html`):
  - new section 11 "What it's good for": the terrain-adjusted formula
    (curves by steppiness), pace on every White Mountains trail, bike/run
    vs walk ratios by slope, whole-hike time errors;
  - plan status, timeline (through 12 Oct), questions for Danni and the
    glossary refreshed;
  - first-pass numbers corrected to the final ones.
- **Slides for 16 Oct** (`meeting_plots/oct16/slides.pdf`, 13 slides,
  beamer): status, dataset map, how we test, the scoreboard, per region,
  what terrain means, checks, the formula, the every-trail map, modes,
  whole hikes, questions. The 10-minute script in `Meeting_Prep_Oct16.md`
  now follows them.
- Whole-hike numbers in the paper notes and the brief had mixed in the 5 m
  run; now all from the final run (13.0% terrain, 10.0% pace, 9.6% both).
- **Two robustness checks** (decision #101,
  `results/t3_harness_robust/robust_summary.md`):
  - **Newer hikes:** trained on hikes up to 2019, tested on 2020–2026:
    terrain +2.2% / +2.9%, tags +0.9%. Same as random new hikers.
  - **GPS recording rate:** in unseen regions the terrain gain is the same
    for traces recorded every ≤ 2 s, 2–10 s and > 10 s (+1.7%, +2.4%,
    +1.9%). Not an artifact of sparse GPS points.
  - Side finding: sparse traces read ~10% slow on flat ground, probably
    because short stops hide between points.
- Paper outline R1–R3c refreshed to the final numbers (some were first-pass:
  "15 of 17", Campbell "−10% in the Adirondacks", embeddings "+0.7%").
- **Paper Fig. 2, speed vs slope** (`paper/figures/fig_curve.png`; the
  plan's claims 2 and 4, missing from the skeleton until now):
  - real hikers peak near 4.2 km/h on level to gently descending trail;
    Tobler is ~20% too fast on gentle grades and ~18% too slow on climbs
    steeper than 25%; Campbell's curve is ~20% too fast on steep climbs;
  - same hiker, same trail (2,763 out-and-back pairs): down/up 1.08 at
    3–10% grade, 1.23 above 30% (Tobler 1.42). Our pooled curve implies
    the same ratios.
  - Added as slide 4; the brief's script now has 14 slides.
- **Where terrain helps** (decision #102): most on descents and level
  trail (+2.3% to +2.8%, additive), least on steep climbs (+0.8%). Footing
  limits descents; effort limits climbs. Tags add ≤ 1.4% at every slope.
- **Travel mode, the plan's test** (decision #103): one shared curve times
  a per-mode multiplier vs a curve per mode, scored on held-out outings.
  Runners: the multiplier (×2.5) is enough. Bikes/skis: their own curve
  predicts 3.8% better; a ×3.2 multiplier is 15% too slow on descents and
  35% too fast on climbs.
- **Sparse traces explained** (decision #104, `t1_sampling_check.py`):
  thinning 1,020 dense walking traces to 30 s between points lowers
  measured speed by 11% (cut corners: −6% distance; hidden stops: +8%
  moving time). Real sparse traces show the same pattern, so it is how we
  measure, not slower hikers. Without traces logged every > 10 s the
  curve peaks at 4.28 km/h (vs 4.17). Data card updated; a T1 v2 fix is a
  question for the mentors.
- **Pipeline guide** (`travel-speed-gate1/PIPELINE.md`): how to re-run
  everything from raw downloads to the paper PDF, with commands, outputs,
  run times, what to re-run after a change, and where each paper number
  comes from. Gaps closed on the way: pinned packages
  (`requirements-pipeline.txt`), the env recipe (`cluster/make_env.sh`),
  a script for the Fig. 1 inset data (`make_paper_data.py`), and the
  `hetero` run in `cluster/refresh_harness.sh`.
- **References checked** (`paper/refs.bib`, `paper/RELATED_WORK.md`):
  - every entry verified against Crossref or arXiv; incomplete ones fixed
    (Wood et al. 2023, HikingTTE, Campbell 2018, AlphaEarth);
  - new: **Huang et al. 2026** (Applied Geography; Hong Kong, 7,913
    tracks, 16 factors incl. weather, boosted trees, random split), Šerić
    et al. 2022 (Sentinel-2, one Croatian range), Higgins 2021, Goodwin et
    al. 2025, Pagneux et al. 2023 (findings not read yet);
  - none of the prior work tests transfer to unseen regions; Wood et al.
    found no whole-route gain over existing functions (13.5–15.5% for
    every model);
  - a related-work sheet for Brian's Introduction; the paper's
    Introduction notes now cite them.
- **Why tags don't transfer, tested** (decision #105, `t3_tag_transfer.py`):
  the paper's explanation ("the same tag means different things in
  different places") was wrong. Within the same hike, tag values act the
  same in every region (harder sac_scale slower in 10/10, paved faster in
  10/10). What differs is presence: sac_scale is on 1–96% of walked trail
  by region, and an untagged trail is faster than a tagged one in some
  regions and slower in others. Terrain: same sign in 17/17 regions.
  In unseen regions the tag model scores about the same on untagged and
  tagged trail (+0.8% / +0.9%), so missing tags aren't where it loses on
  average; trees on tags lose most (+1.5% → +0.4%). Paper, outline, brief
  and explainer corrected.
- **Season and time of day** (decision #106, `t3_season_time.py`; harness
  runs `context`, `contextterrain`): they add nothing for new hikers
  (+0.1%) and hurt in new regions (−0.3%, trees −1.3%); added to terrain
  they lower its unseen-region gain (+2.1% → +1.8%, trees +2.8% → +1.7%).
  Seasonal effects are region-specific (winter hikes +6% in the San
  Gabriels, −5% in the Bay Area), so they don't transfer. Within a hike,
  afternoon vs morning +0.1%; the first hour is ~3% faster and hours 1–3
  ~3% slower, which follows the route (approach, then the climb).
- **No neighbours in training** (decision #107; harness splits `macro`
  and `eastwest`, run `zones`): with a whole zone held out, terrain +1.9%
  / +2.7% (tags +0.7% / −0.1%); trained on the West and tested on the East
  and back, +2.6% / +3.3% (tags +1.5% / −0.3%). Terrain beats tags in every
  bootstrap draw, in all 5 zones and both directions. Caveat: the
  5-number formula travels less well (+0.6% for a zone; fitted on the East
  it misses the West, −0.8%). Harness fix: trees drop columns that are
  constant in a fold's training rows (the main run reproduces to 1e-16).
- **Weather** (decision #108, `t2_weather.py`: Daymet, each hike's day and
  place, 1,921 of 1,992 outings; harness runs `weather`, `weatherterrain`):
  hot days (> 25 °C) 3% slower and snow on the ground 4% slower than the
  region's average hike, rain and humidity nothing clear. But weather
  doesn't improve predictions: alone −0.0% (trees −1.9%) in new regions,
  with terrain +1.9% / +1.4% instead of +2.1% / +2.8%, on top of the
  hiker's own pace +0.0%. The paper's last untested limitation is now a
  result.
- **Paper: Data and Methods drafted by Claude** (Brian asked, 13 Oct), from
  the pipeline code and the final numbers; marked in red as drafts to
  rewrite in his own words, with AI disclosure. NLCD 2021 reference added
  (checked on DataCite). The paper now renders in Times with bold run-in
  heads (`fontenc` T1 under tectonic).
- **Backup slides** (4, after the questions) and a sparse-trace figure.
- **Presenter's card** (`meeting_plots/oct16/presenter_card.pdf`, one page):
  opening line, numbers to know, what's new since 9 Oct, the 7 questions
  (now including which figures to keep), short answers to hard questions.

## Sun 11 Oct 2026

- Shenandoah and Pisgah: left out 5 tiles with highway traffic and no
  hiking signal in the lab crawl (decision #75). Saves ~5–7 h of OSM API time.
- **Two paths in parallel** (Brian's idea): fast *lab-only* builds for the 5
  city regions now (trail maps + elevation + lab traces; ~15–30 min each),
  while their full OSM downloads continue; a finished full download rebuilds
  the region with everything. North Shore built (lab-only): 91 hiking
  traces, 65 walking hikes.
- The size probe now counts tiles that hit the API's depth limit as capped
  instead of skipping the whole region.
- GitHub repo created (private): the whole GeoAI folder except `.venv/` and
  the 12 GB download cache; renamed to **GeoAI** to match the folder.
- **First multi-region findings** (12 regions, 237k walking segments, 1,503
  outings; `results/t1_findings/`):
  - a rounded-top curve beats Tobler's sharp peak;
  - downhill advantage grows 1.08 → 1.24 with grade (Tobler: 1.42);
  - variance after slope: 26% hiker/day, 74% along the trail, 2% region;
  - no fatigue effect.
- **Literature + data survey** (research agent). Our peak speed and rounded
  curve replicate Campbell et al. 2019/2022; Wood et al. 2023 (UK, OSM +
  lidar) is the closest analog; STRIDE (2024) is the lidar baseline. No
  prior work tests transfer to unseen regions, so the paper should lead
  with that: remote sensing vs map tags under leave-one-region-out. Free
  data: AlphaEarth embeddings (Source Cooperative mirror), Meta 1 m canopy
  height (AWS), 3DEP point clouds (AWS), MODIS/SNODAS snow. IGARSS: deadline
  11 Jan 2027 confirmed, portal opens 10 Nov.
- Plan to the paper written: **`docs/NEXT_STEPS.md`**.
- **`Project_Explainer.html`**: one visual page explaining the whole project
  (basics, design, plan, story, pipeline, dataset map, findings, literature,
  next steps, glossary), drawn from the real numbers. Rebuild with
  `make_explainer_data.py` (cluster) + `make_explainer.py`.
- All 5 lab-only builds finished (North Shore, San Gabriels, Columbia Gorge,
  Wasatch, Bay Area): **15 regions built**, 2,375 hiking traces, 1,666
  walking outings, ~4,100 walking hours, 387 bike/ski traces; pooled walking
  curve v0 4.27 km/h, k 1.78. Full downloads continue.
- **Shenandoah built** (full download, 05:50): 83 hiking traces, 41 walking
  outings; one tile capped by the API's time limit (reaches back only to May
  2023; decision #77). **16 regions built**: 2,458 hiking traces, 1,707
  walking outings, 4,172 h; pooled v0 4.28 km/h, k 1.78.
- **Pisgah built** (08:50): 75 hiking traces, 38 walking outings, 32
  bike/ski. **All 17 planned regions are built** (12 full + 5 lab-only):
  2,533 hiking traces, 1,745 walking outings, 4,227 walking hours, 446
  bike/ski traces; pooled v0 4.27 [4.21, 4.33] km/h, k 1.78. Left for T1:
  upgrading the 5 lab-only city regions with their full downloads (North
  Shore running), plus the optional stop-rule hand check.
- **T1 close-out** (morning):
  - Elevation source under the trails, all 17 regions (decision #78): 1 m
    lidar under ≥ 83% of walked trail in 13 regions; weak in Yosemite
    (70%), Olympic (29%), the Columbia Gorge (21%, mostly 3 m) and the North
    Shore (0%: USGS has only ~10 m in Canada).
  - **Mode check** (decision #79): 246 hiking traces whose own GPS app
    named the activity (Garmin "hiking", Strava "Afternoon Ride", ...). 93%
    of labeled hikes were called walking; only 3% of the traces we call
    walking were labeled bike or ski.
  - **One combined dataset** (decision #80): `data/t1_all/` on the cluster.
    It holds 627k segments of hiking traces, with the walking analysis set
    flagged: 261k segments, 1,744 outings, 4,227 h, 13,054 km. One data
    card explains every column (`results/t1_all/DATA_CARD.md`).
- **T3 evaluation harness, first results** (`t3_harness.py`, decisions #81,
  #82). Each model predicts a speed distribution for every 50 m walking
  segment; scored on held-out outings, held-out 10 km blocks, and **held-out
  regions** (leave one of 17 out):
  - **Tobler as published is 13% worse** (CRPS) than a slope-only curve
    refitted to our data, and explains none of the variance (R² −0.07 vs
    0.17).
  - Curve shape barely matters once refitted (tent, rounded, Lorentz:
    within 0.5%).
  - **OSM tags help little:**
    - within a region: +1%;
    - in an unseen region: +0.2% (additive model);
    - boosted trees on tags get worse in unseen regions (−0.9%).
  - **The hiker matters more than the map.** Knowing a hiker's pace from
    their first km cuts whole-hike moving-time error from 13.7% to 9.9%
    (median) in unseen regions. 1 km stretch error drops from 17% to 14%.
  - **Place memory** (how fast *other* hikers went in the same 100 m
    cell) adds +1.3% within a region. Tags reach ~75% of that there, but
    keep little of it in new regions. That gap is what remote sensing has
    to close.
  - Calibrated: 90% intervals cover 88% of held-out speeds.
- **First remote-sensing result** (White Mountains pilot, decision #83):
  - Terrain from the 1 m lidar DEM along each segment's path: roughness,
    "steppiness" of the profile, side slope.
  - Raw pattern: the smoothest fifth of segments is ~14% faster than the
    slope curve says; the steppiest fifth ~11% slower.
  - CRPS skill, new hikers: **lidar +3.8%**, tags +1.7%, place memory
    +1.5%.
  - New 10 km squares: **lidar +3.1%**, tags +0.7%.
  - So lidar beats tags 2–4× in this region and holds up in unseen map
    squares.
- **1 m elevation for all 16 US regions downloading** on the cluster
  (decision #84): ~12.5 GB from USGS 3DEP, ~9 h, in parallel with the OSM
  queue. It feeds the leave-one-region-out test of lidar vs tags, the
  paper's lead.
- **The lead result, all 17 regions** (decision #85):
  - The same terrain profile, read from the 5 m elevation T1 already had (in
    the White Mountains 5 m ≈ 1 m).
  - **In regions the model never saw:** terrain +1.6% (additive) / +2.2%
    (trees) CRPS skill; tags +0.2% / −0.9%.
  - **Terrain beats tags in 15 of 17 held-out regions**; the other two are
    ties.
  - Control: ~60% of the gain is uneven grade *inside* the 50 m segment,
    which a DEM sees and an average slope or a tag can't; ~40% is
    difficulty beyond grade.
  - With the hiker's own pace: +10.3–11.0%, and whole-hike time error
    13.7% → 9.4%.
- **North Shore rebuilt from its full download** (10:53): 242 hiking traces
  (was 91 lab-only), 165 walking outings, v0 4.38 km/h. All 17 pooled:
  2,684 hiking traces, 1,848 walking outings, 4,374 h, v0 4.27 km/h. San
  Gabriels downloading next (≤ 2,307 pages).
- Paper outline: `paper/OUTLINE.md` (4-page budget, Table 1, figures).
- 95% bootstrap intervals (resampling whole regions): terrain minus tags in
  unseen regions +0.7 to +2.4 points, above zero in every draw.
- What "terrain" means in speed, all 17 regions (`t2_terrain_effects.py`):
  - the smoothest fifth of trail profiles is ~9% faster than slope alone
    predicts; the steppiest fifth ~8% slower;
  - every region shows the same direction;
  - side slope doesn't matter.
- Draft paper figures: `paper/figures/fig_skill.png` (skill by model with
  CIs) and `fig_regions.png` (terrain vs tags per held-out region).
- **San Gabriels rebuilt from its full download** (13:55): 141 hiking traces
  (was 81 lab-only), 116 walking outings, v0 4.08 km/h. One LA-side tile is
  capped by the API's time limit and reaches back only to July 2023 (like
  Shenandoah, decision #77). All 17 pooled: 2,744 hiking traces, 1,892
  walking outings, 4,481 h, v0 4.28 [4.21, 4.36] km/h. Columbia Gorge
  downloading next (≤ 3,076 pages).
- The 1 m elevation download is slower than estimated: the Cascades alone
  have 2,766 cells (~3.5 h). ETA for all regions ~21:00 CDT.
- Robustness (decision #86): terrain is not a proxy for "which region". It
  adds ~1.8 points on top of each region's own speed offset.
- **Vegetation from 30 m national maps adds nothing** (decision #87): tree
  canopy cover and land cover (NLCD 2021) give +0.0% in unseen regions,
  alone or with terrain. The remote-sensing signal is in the elevation
  data; fine-scale understory from lidar points is the last vegetation test.
- **Published baselines added** (decision #88):
  - Campbell et al. 2022's median curve (Utah and California AllTrails
    hikes, nothing fitted on our data) ties our refitted slope curve in
    unseen regions (−0.6%, interval includes 0), against Tobler's −13%.
  - It is region-dependent: −10% in the Adirondacks, +4% on the North Shore.
  - STRIDE (lidar model, coefficients from its R package) enters with the
    1 m roughness run tonight.
- **Columbia Gorge rebuilt from its full download** (20:23): 104 hiking
  traces (was 43 lab-only), 67 walking outings, v0 4.63 km/h. All 17
  pooled: 2,805 hiking traces, 1,935 walking outings, 4,597 h, v0 4.29
  km/h. Wasatch downloading (≤ 2,436 pages), then the Bay Area.
- The 1 m elevation download finished (~20:20, 12,499 cells); 1 m terrain
  and STRIDE roughness are being computed for all regions.
- **1 m lidar results** (decision #89):
  - 1 m terrain ≈ 5 m terrain in unseen regions (+1.5–2.4%); terrain beats
    tags in 16 of 17 regions.
  - STRIDE as published −17.7% (worse than Tobler: its roughness term
    over-penalizes trails); refitted +0.1%.
  - The trail's elevation profile carries the signal, not micro-roughness.
- **Satellite embeddings pilot** (decision #90; AlphaEarth 2022 from the
  free Source Cooperative mirror, CC-BY):
  - White Mountains: +2.6–3.3% alone, +4.6–4.9% with terrain
    (complementary).
  - Running for all 17 regions overnight (~10–15 GB) for the unseen-region
    test.
- Draft meeting brief for 16 Oct: `Meeting_Prep_Oct16.md`.
- **A terrain-adjusted hiking function** (T4, decision #91): Tobler's
  formula with peak speed and slope sensitivity depending on trail
  steppiness, one number from any DEM.
  - Smooth trails peak at 4.56 km/h, steppy ones at 3.82.
  - +0.65% in unseen regions; beats tags in 11 of 17 regions.
- **Whole-hike times** (decision #92, 1,199 hikes in unseen regions): median
  error Tobler 14.0%, slope curve 13.7%, + terrain 13.0%, + personal pace
  + terrain 9.5% (52% of hikes within ±10%).
- **Satellite embeddings, all 17 regions** (decision #93):
  - Within regions they're strong (+2.9% with trees; +4.5% with terrain).
  - In unseen regions they're unreliable: +0.7% / −0.1%, ranging from +5%
    to −5% by region.
  - Terrain from elevation data is what transfers.
  - Paper angle: "embeddings help locally, lidar terrain transfers".
- **T1 complete** (23:59):
  - Wasatch rebuilt from its full download: 131 hiking traces (was 60
    lab-only), 91 walking outings, v0 4.80 km/h.
  - The Bay Area stays lab-only: the API times out on its freeway-dense
    tiles (decision #94).
  - Final T1: 17 regions (16 full + 1 lab-only), 2,876 hiking traces,
    1,994 walking outings, 4,702 walking hours, 490 bike/ski traces; pooled
    v0 4.31 [4.23, 4.37] km/h, k 1.80.
  - An overnight refresh (`cluster/refresh_all.sh`) rebuilds the combined
    dataset, checks, covariates and every harness run on the final T1.

## Sat 10 Oct 2026

- **Moved the whole T1 pipeline to the lab cluster** (03:30): project copy
  `/engrfs/project/jacobsn/zhou.n/travel-speed/`, Python 3.12 env, Slurm
  jobs: one polite OSM download queue; each finished region submits its own
  elevation + build jobs. Limits found: ≤ 8 CPUs/job, ≤ 4 running jobs.
- Robustness after a 5-hour network outage on the laptop (decision #67):
  download passes retry stopped tiles; builds require complete downloads;
  USGS elevation fallbacks (direct image, then 4 stitched quarters).
- **OSM API depth limit** (decision #70): the trackpoints API times out
  past ~page 906 of one area; such tiles count as complete up to that limit
  (Cascades Issaquah tile reaches back to Oct 2009; Boulder tile to Aug 2009).
- Fixed: builder read only 600 cached pages per tile; corrupt GPX points
  (NMEA text as coordinates) crashed 5 builds.
- **10 regions built**: 1,923 hiking traces (1,857 independent outings),
  1,369 walking hikes, 3,608 walking hours, 294 bike/ski traces. Pooled
  walking curve: v0 4.25 [4.16, 4.33] km/h, k 1.80 [1.72, 1.87], fastest
  slope −4.5%.
- Elevation source under walked trails (decision #73): 1 m lidar for
  87–100% of segments, except Olympic (29%). Olympic's low k is partly a
  coarse-DEM artifact; the Smokies' isn't.

## Fri 9 Oct 2026

- Morning: weekly meeting with Danni and Tianyi (T1 v0 results).
  **Decisions:** finish T1 completely, then T2; do as many regions as
  possible across the US / North America; lab storage access requested via
  Mark Bober (EIT).
- 1 m elevation downloaded overnight for every walked White Mountains trail.
- Lab storage access works. `OSM_data` = the lab's crawl of the original
  files of ~1.5M public + identifiable OSM traces (2016–2022). Indexed on the
  cluster; 23 candidate regions scouted; traces extracted per region.
- T1 pipeline generalized to any region (`regions.py`, `--region`).
- White Mountains T1 v1: + lab traces, near-duplicate removal, outings →
  235 hiking traces (218 outings); curve unchanged.
- T1 checks done: 50 m segments kept (25 m gives the same curve); 1 m vs 5 m
  slope: no difference (the curve's rounded top is real); map-match rate 97%,
  failures are correct non-matches; travel mode anchored on foot-only
  trails (walk / run / bike-or-ski); 10 km blocks for geographic hold-out;
  sampling-interval stratification.

## Thu 8 Oct 2026

- T1 started for the White Mountains (agreed with Danni 2 Oct): full tile
  download + original GPX files; HMM map-matching test (median 100% matched,
  2.2 m); blind stop-labeling sheet.
- T1 v0 built overnight: 192 hiking traces, 34,652 trail segments; walking
  curve v0 4.25 km/h, k 2.08, fastest slope −5%; robust across 4 stop
  rules; out-and-back pairs: downhill only ~15% faster (Tobler: 42%).

## Fri 2 Oct 2026

- Gate 1 run on real OSM data for 3 candidate regions (v2 of the audit
  script after real data exposed 3 bugs). Usable on-trail share 44–54%.
- Meeting with Danni: **region = White Mountains**. Progress Report #1
  submitted.

---

## Next (as of 11 Oct)

See `docs/NEXT_STEPS.md` (written 11 Oct) for the plan from here to the
IGARSS paper.
