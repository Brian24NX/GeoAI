#!/bin/bash
# Comparison 1 (Danni's positioning doc, 18 Dec 2026): 5 m piece grades for
# every region (t2_pieces5m.py, 8 regions at a time), then Table I's harness
# runs scored against slope_curve_pw. Progress: logs/pw.log.
#   sbatch -A engr-class-any -p linuxlab-project -c 8 --mem 48G \
#          -t 8:00:00 -o logs/pw_job_%j.out cluster/pw_job.sh
set -u
cd /engrfs/project/jacobsn/zhou.n/travel-speed
PY=/engrfs/project/jacobsn/zhou.n/envs/t1/bin/python
say() { echo "$(date '+%Y-%m-%d %H:%M:%S')  $*" | tee -a logs/pw.log; }
say "start pieces5m"
REG=$($PY -c "import pandas as pd; print(' '.join(sorted(set(pd.read_parquet('data/t1_all/segments_L50.parquet', columns=['region']).region))))")
printf "%s\n" $REG | xargs -P 8 -I{} sh -c \
  "$PY -u -W ignore t2_pieces5m.py --region {} >> logs/pw_steps.log 2>&1"
N=$(ls data/t2/pieces5m_*.parquet | wc -l)
say "done  pieces5m: $N files for $(echo $REG | wc -w) regions"
[ "$N" -eq "$(echo $REG | wc -w)" ] || { say "FAILED pieces5m"; exit 1; }
export OMP_NUM_THREADS=2
for r in terrain15m_pw landcover_pw vegonly_pw; do
  bash cluster/refresh_harness.sh $r && say "done  harness $r" \
    || say "FAILED harness $r" &
done
wait
for r in aef_pw aefterrain_pw; do
  bash cluster/refresh_harness.sh $r && say "done  harness $r" \
    || say "FAILED harness $r" &
done
wait
say "PW DONE"
