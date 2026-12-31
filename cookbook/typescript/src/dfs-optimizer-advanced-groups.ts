// Apply mutual-exclusion, membership pool, and capped atomic player groups — DFS
// Generated from schema/api/examples/dfs-optimizer-advanced-groups.yml — do not edit.

import { StatApi } from '@stat-api/client';

const api = new StatApi(); // reads STAT_API_KEY from the environment

// Optimize 10 lineups with 3 group idioms and exclusions
const groupsRes = await api.dfs.slates.optimizerLineups(1126128, {
  mode: 'fast',
  strategy: 'none',
  lineup_count: 10,
  min_unique_players: 2,
  exclude_teams: ['LV'],
  exclude_games: [43547],
  player_groups: [
    { slate_player_ids: [44186556, 44186564], min_players: 0, max_players: 1 },
    { slate_player_ids: [44186570, 44186568, 44186574], min_players: 1, max_players: 2 },
    { slate_player_ids: [44186595, 44186568], max_exposure_pct: 40 },
  ],
});

// Print exclusion count and realized group exposures
const p = groupsRes.portfolio;
const poolById = new Map(groupsRes.player_pool.map((pl) => [pl.slate_player_id, pl]));
const excl = groupsRes.diagnostics.excluded?.by_caller ?? 0;
const shortfalls = (p.min_exposure_shortfalls ?? []).length;
console.log(
  `Slate ${groupsRes.slate.id} (${groupsRes.slate.league}/${groupsRes.slate.operator}) | source=${groupsRes.source.name} lineups=${p.lineup_count} unique=${p.unique_players} mean_pts=${p.mean_lineup_points.toFixed(2)}`,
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
for (const l of groupsRes.lineups.slice(0, 3)) {
  console.log(
    `Lineup #${l.rank} | salary=${l.salary} pts=${l.projected_points.toFixed(2)} stack=${l.stack.summary}`,
  );
}
