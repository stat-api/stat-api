// Bring your own player projections and exposure overrides — DFS
// Generated from schema/api/examples/dfs-optimizer-custom-projections.yml — do not edit.

import { StatApi } from '@stat-api/client';

const api = new StatApi(); // reads STAT_API_KEY from the environment

// Optimize 5 lineups from caller-supplied projections
const byopRes = await api.dfs.slates.optimizerLineups(1126128, {
  mode: 'fast',
  strategy: 'none',
  lineup_count: 5,
  min_unique_players: 2,
  players: [
    { slate_player_id: 44186567, projected_points: 25, max_exposure_pct: 70 },
    { slate_player_id: 44186595, projected_points: 22, min_exposure_pct: 30 },
    { slate_player_id: 44186556, projected_points: 24.5, max_exposure_pct: 60 },
    { slate_player_id: 44186645, projected_points: 19.5 },
    { slate_player_id: 44186564, projected_points: 20.5 },
    { slate_player_id: 44186562, projected_points: 21 },
    { slate_player_id: 44186596, projected_points: 16 },
    { slate_player_id: 44186554, projected_points: 24 },
    { slate_player_id: 44186570, projected_points: 23.5, min_exposure_pct: 40 },
    { slate_player_id: 44186568, projected_points: 19 },
    { slate_player_id: 44186574, projected_points: 18.5 },
    { slate_player_id: 44186641, projected_points: 13.5 },
    { slate_player_id: 44186789, projected_points: 11.5 },
    { slate_player_id: 44186860, projected_points: 9 },
    { slate_player_id: 44186666, projected_points: 14 },
    { slate_player_id: 44187005, projected_points: 9.5 },
    { slate_player_id: 44187045, projected_points: 9 },
    { slate_player_id: 44187052, projected_points: 7.5 },
  ],
});

// Print caller-source portfolio and exposures
const p = byopRes.portfolio;
const poolById = new Map(byopRes.player_pool.map((pl) => [pl.slate_player_id, pl]));
const excl = byopRes.diagnostics.excluded?.by_caller ?? 0;
const shortfalls = (p.min_exposure_shortfalls ?? []).length;
console.log(
  `Slate ${byopRes.slate.id} (${byopRes.slate.league}/${byopRes.slate.operator}) | source=${byopRes.source.name} lineups=${p.lineup_count} unique=${p.unique_players} mean_pts=${p.mean_lineup_points.toFixed(2)}`,
);
console.log(
  `Diversity pds=${p.diversity.composite_diversity_score.toFixed(2)} overlap=${p.mean_pairwise_overlap.toFixed(2)} max_overlap=${p.diversity.max_pair_overlap} eff_shannon=${p.diversity.effective_players_shannon.toFixed(2)} excluded=${excl} shortfalls=${shortfalls}`,
);
const sortedExps = [...p.exposures.players].sort(
  (a, b) => b.lineups - a.lineups || a.slate_player_id - b.slate_player_id,
);
for (const e of sortedExps.slice(0, 8)) {
  const pl = poolById.get(e.slate_player_id);
  console.log(
    `Exposure ${pl?.name ?? ''} (${pl?.team ?? ''}) | lineups=${e.lineups}/${p.lineup_count} pct=${e.exposure_pct.toFixed(2)}%`,
  );
}
for (const l of byopRes.lineups.slice(0, 3)) {
  console.log(
    `Lineup #${l.rank} | salary=${l.salary} pts=${l.projected_points.toFixed(2)} stack=${l.stack.summary}`,
  );
}
