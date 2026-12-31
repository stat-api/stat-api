// Control player exposures, locks, excludes, and diversity weight — DFS
// Generated from schema/api/examples/dfs-optimizer-exposures-locks.yml — do not edit.

import { StatApi } from '@stat-api/client';

const api = new StatApi(); // reads STAT_API_KEY from the environment

// Optimize 8 lineups with exposure bounds and locks
const expRes = await api.dfs.slates.optimizerLineups(1126128, {
  mode: 'fast',
  strategy: 'none',
  lineup_count: 8,
  diversity_weight: 0.35,
  min_unique_players: 2,
  max_player_exposure_pct: 75,
  players: [
    { slate_player_id: 44186570, lock: true },
    { slate_player_id: 44186556, exclude: true },
    { slate_player_id: 44186562, min_exposure_pct: 50, max_exposure_pct: 75 },
    { slate_player_id: 44186564, max_exposure_pct: 50 },
    { slate_player_id: 44186645, max_exposure_pct: 100 },
  ],
});

// Print portfolio diversity metrics and realized player exposures
const p = expRes.portfolio;
const poolById = new Map(expRes.player_pool.map((pl) => [pl.slate_player_id, pl]));
const excl = expRes.diagnostics.excluded?.by_caller ?? 0;
const shortfalls = (p.min_exposure_shortfalls ?? []).length;
console.log(
  `Slate ${expRes.slate.id} (${expRes.slate.league}/${expRes.slate.operator}) | source=${expRes.source.name} lineups=${p.lineup_count} unique=${p.unique_players} mean_pts=${p.mean_lineup_points.toFixed(2)}`,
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
for (const l of expRes.lineups.slice(0, 3)) {
  console.log(
    `Lineup #${l.rank} | salary=${l.salary} pts=${l.projected_points.toFixed(2)} stack=${l.stack.summary}`,
  );
}
