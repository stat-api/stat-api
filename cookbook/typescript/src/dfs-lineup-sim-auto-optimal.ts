// Generate 20 Optimal GPP Lineups (Zero Config) — DFS
// Generated from schema/api/examples/dfs-sim-auto-optimal.yml — do not edit.

import { StatApi } from '@stat-api/client';

const api = new StatApi(); // reads STAT_API_KEY from the environment

// Generate 20 optimal GPP lineups
const autoBuild = await api.dfs.slates.simLineups(1126128, {}, { wait: true });

// Print portfolio EV, ROI%, and top lineups
const contest = autoBuild.contest;
const portfolioPayout = autoBuild.portfolio.payout;
if (!contest || !portfolioPayout) throw new Error('missing contest or portfolio payout');
console.log(
  `Slate ${autoBuild.slate.id} | contest ${contest.contest_id} | lineups=${autoBuild.portfolio.lineup_count} ev=${portfolioPayout.ev_dollars.toFixed(2)} roi_pct=${portfolioPayout.roi_pct.toFixed(2)} diversity=${autoBuild.portfolio.diversity.composite_diversity_score.toFixed(2)}`,
);
for (const l of autoBuild.lineups.slice(0, 5)) {
  if (!l.payout) throw new Error('missing lineup payout');
  console.log(
    `SimLineup #${l.rank} | salary=${l.salary} proj=${l.projected_points.toFixed(2)} ev=${l.payout.ev_dollars.toFixed(2)} roi_pct=${l.payout.roi_pct.toFixed(2)} win_pct=${l.payout.win_pct.toFixed(2)}`,
  );
}
