// Reweight game scenarios and add custom shootout branches — DFS
// Generated from schema/api/examples/dfs-sim-custom-scenarios.yml — do not edit.

import { StatApi } from '@stat-api/client';

const api = new StatApi(); // reads STAT_API_KEY from the environment

// Run SIM build with weighted & custom game scenarios
const scenarioBuild = await api.dfs.slates.simLineups(
  1126128,
  {
    contest_type: 'gpp',
    lineup_count: 5,
    sim_game_runs: 200,
    sim_seed: 42,
    scenarios: [
      {
        game_id: 43545,
        probabilities_pct: { '1': 40, '2': 15 },
        custom: [
          {
            label: 'High-Total Shootout',
            probability_pct: 25,
            filters: [{ metric: 'total_points', op: 'gte', value: 52.5 }],
          },
        ],
      },
    ],
  },
  { wait: true },
);

// Print scenario-weighted portfolio EV, ROI%, and top lineups
const contest = scenarioBuild.contest;
const portfolioPayout = scenarioBuild.portfolio.payout;
if (!contest || !portfolioPayout) throw new Error('missing contest or portfolio payout');
console.log(
  `Slate ${scenarioBuild.slate.id} | contest ${contest.contest_id} | lineups=${scenarioBuild.portfolio.lineup_count} ev=${portfolioPayout.ev_dollars.toFixed(2)} roi_pct=${portfolioPayout.roi_pct.toFixed(2)} diversity=${scenarioBuild.portfolio.diversity.composite_diversity_score.toFixed(2)}`,
);
for (const l of scenarioBuild.lineups.slice(0, 5)) {
  if (!l.payout) throw new Error('missing lineup payout');
  console.log(
    `SimLineup #${l.rank} | salary=${l.salary} proj=${l.projected_points.toFixed(2)} ev=${l.payout.ev_dollars.toFixed(2)} roi_pct=${l.payout.roi_pct.toFixed(2)} win_pct=${l.payout.win_pct.toFixed(2)}`,
  );
}
