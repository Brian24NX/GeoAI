#!/bin/bash
# One harness run of the refresh (see refresh_all.sh). Argument: a name.
#   sbatch ... cluster/refresh_harness.sh terrain5m
set -u
cd /engrfs/project/jacobsn/zhou.n/travel-speed
PY=/engrfs/project/jacobsn/zhou.n/envs/t1/bin/python
H="$PY -u -W ignore t3_harness.py"
T5=$(ls data/t2/terrain5m_*.parquet)
T1=$(ls data/t2/terrain1m_*.parquet)
LC=$(ls data/t2/landcover_*.parquet)
AE=$(ls data/t2/aef2022_*.parquet)
CX=$(ls data/t2/context_*.parquet 2>/dev/null)   # t3_season_time.py
WX=$(ls data/t2/weather_*.parquet 2>/dev/null)   # t2_weather.py
LV=$(ls data/t2/lidarveg_*.parquet 2>/dev/null)  # t2_lidarveg.py
LS=$(ls data/t2/lidarstrata_*.parquet 2>/dev/null)  # t2_lidarveg.py --strata
T10=$(ls data/t2/terrain10m_*.parquet 2>/dev/null)  # t2_terrain_coarse.py (#131)
T30=$(ls data/t2/terrain30m_*.parquet 2>/dev/null)
AC=$(ls data/t2/aspcurv5m_*.parquet 2>/dev/null)
TC=$(ls data/t2/terraincop30_*.parquet 2>/dev/null)  # --source cop30 (#132)
PC=$(ls data/t2/pieces5m_*.parquet 2>/dev/null)  # t2_pieces5m.py (Comparison 1)
PW="--pieces $PC --baseline slope_curve_pw"
TER="pitch_max pitch_sd relief_sd hidden_grade cross_slope"
feat() { for c in $TER; do printf "%s_%s " $c $1; done; }
LVR="wm adk catskills greenmtn shenandoah smokies pisgah frontrange wasatch cascades gorge olympic sangabriel tahoe"   # Bay Area dropped (#136)
say() { echo "$(date '+%Y-%m-%d %H:%M:%S')  $*" | tee -a logs/refresh.log; }
case "$1" in
  base)       $H --out results/t3_harness ;;
  terrain5m)  $H --covariates $T5 --out results/t3_harness_terrain5m ;;
  hidden5m)   $H --covariates $T5 --features hidden_grade_5m \
                 --out results/t3_harness_hidden5m ;;
  terrain15m) $H --covariates $T5 $T1 --out results/t3_harness_terrain15m ;;
  landcover)  $H --covariates $LC --out results/t3_harness_landcover ;;
  aef)        $H --covariates $AE --out results/t3_harness_aef ;;
  aefterrain) $H --covariates $AE $T5 --out results/t3_harness_aef_terrain ;;
  robust)     $H --covariates $T5 $T1 --splits outing5 block5 loro time \
                 --out results/t3_harness_robust ;;
  hetero)     $H --covariates $T5 $T1 --hetero --out results/t3_harness_hetero ;;
  context)    $H --covariates $CX --out results/t3_harness_context ;;
  zones)      $H --covariates $T5 $T1 --splits macro eastwest \
                 --out results/t3_harness_zones ;;
  weather)    $H --covariates $WX --out results/t3_harness_weather ;;
  vegterrain) $H --regions $LVR --covariates $T5 $T1 \
                 --out results/t3_harness_veg15_terrain ;;
  vegonly)    $H --regions $LVR --covariates $LV \
                 --out results/t3_harness_veg15_lidarveg ;;
  vegboth)    $H --regions $LVR --covariates $T5 $T1 $LV \
                 --out results/t3_harness_veg15_terrain_lidarveg ;;
  wmterrain)  $H --regions wm --splits outing5 block5 \
                 --covariates data/t2/terrain5m_wm.parquet \
                 data/t2/terrain1m_wm.parquet --out results/t3_harness_wm_terrain ;;
  wmveg)      $H --regions wm --splits outing5 block5 \
                 --covariates data/t2/lidarveg_wm.parquet \
                 --out results/t3_harness_wm_lidarveg ;;
  wmterrainveg) $H --regions wm --splits outing5 block5 \
                 --covariates data/t2/terrain5m_wm.parquet \
                 data/t2/terrain1m_wm.parquet data/t2/lidarveg_wm.parquet \
                 --out results/t3_harness_wm_terrain_lidarveg ;;
  weatherterrain) $H --covariates $T5 $T1 $WX \
                 --out results/t3_harness_weather_terrain ;;
  contextterrain) $H --covariates $T5 $T1 $CX \
                 --out results/t3_harness_context_terrain ;;
  regionfe)   $H --covariates $T5 --region-fe --splits outing5 block5 \
                 --out results/t3_harness_regionfe ;;
  hikers)     $H --covariates $T5 $T1 --splits hiker5 loro_hiker \
                 --out results/t3_harness_hikers ;;
  folds15m)   $H --covariates $T5 $T1 --save-folds \
                 --out results/t3_harness_terrain15m_folds ;;
  foldshikers) $H --covariates $T5 $T1 --splits hiker5 loro_hiker --save-folds \
                 --out results/t3_harness_hikers_folds ;;
  fixid15m)   $H --covariates $T5 $T1 --out results/t3_harness_terrain15m_fixid ;;
  vegterrainfix) $H --regions $LVR --covariates $T5 $T1 \
                 --out results/t3_harness_veg15_terrain_fixid ;;
  vegbothfix) $H --regions $LVR --covariates $T5 $T1 $LV \
                 --out results/t3_harness_veg15_terrain_lidarveg_fixid ;;
  strataonly) $H --regions $LVR --covariates $LS \
                 --out results/t3_harness_veg15_strata ;;
  strataterrain) $H --regions $LVR --covariates $T5 $T1 $LS \
                 --out results/t3_harness_veg15_terrain_strata ;;
  # #131: terrain from coarser elevation; the slope comes from the
  # same coarse grid (coarse30s5: 30 m terrain on T1's 5 m slope)
  coarse10)   $H --covariates $T10 --features $(feat 10m) \
                 --slope-from slope_10m --out results/t3_harness_coarse10 ;;
  coarse30)   $H --covariates $T30 --features $(feat 30m) \
                 --slope-from slope_30m --out results/t3_harness_coarse30 ;;
  coarse30s5) $H --covariates $T30 --features $(feat 30m) \
                 --out results/t3_harness_coarse30_slope5m ;;
  aspcurv)    $H --covariates $T5 $T1 $AC \
                 --out results/t3_harness_terrain15m_aspcurv ;;
  # #132: the real 30 m DEM (Copernicus GLO-30), slope from it too
  cop30)      $H --covariates $TC --features $(feat cop30) \
                 --slope-from slope_cop30 --out results/t3_harness_cop30 ;;
  cop30s5)    $H --covariates $TC --features $(feat cop30) \
                 --out results/t3_harness_cop30_slope5m ;;
  # Comparison 1 (Danni, 18 Dec 2026): Table I's runs, every skill number
  # against the slope curve applied to 5 m pieces (slope_curve_pw)
  terrain15m_pw) $H --covariates $T5 $T1 $PW --out results/t3_harness_terrain15m_pw ;;
  landcover_pw)  $H --covariates $LC $PW --out results/t3_harness_landcover_pw ;;
  aef_pw)        $H --covariates $AE $PW --out results/t3_harness_aef_pw ;;
  aefterrain_pw) $H --covariates $AE $T5 $PW --out results/t3_harness_aef_terrain_pw ;;
  vegonly_pw)    $H --regions $LVR --covariates $LV $PW \
                   --out results/t3_harness_veg15_lidarveg_pw ;;
  *) echo "unknown run $1"; exit 2 ;;
esac >> "logs/refresh_harness_$1.log" 2>&1 \
  && say "done  harness $1" || { say "FAILED harness $1"; exit 1; }
