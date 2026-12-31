// Build NFL Showdown CPT/FLEX lineups with salary leave and seat controls — DFS
// Generated from schema/api/examples/dfs-optimizer-showdown-captain.yml — do not edit.

import { StatApi } from '@stat-api/client';

const api = new StatApi(); // reads STAT_API_KEY from the environment

// Optimize 5 PIT @ CIN Showdown Captain lineups
const showdownRes = await api.dfs.slates.optimizerLineups(1179681, {
  mode: 'fast',
  strategy: 'none',
  lineup_count: 5,
  lineup_min_salary: 46500,
  lineup_allow_defense_vs_offense: true,
  diversity_weight: 0.35,
  min_unique_players: 2,
  max_player_exposure_pct: 80,
  players: [
    { slate_player_id: 44296671, lock: true },
    { slate_player_id: 44296708, exclude: true },
    { slate_player_id: 44296679, min_exposure_pct: 60 },
    { slate_player_id: 44296690, max_exposure_pct: 40 },
  ],
});

// Print Showdown exposures and ranked rosters
const p = showdownRes.portfolio;
const poolById = new Map(showdownRes.player_pool.map((pl) => [pl.slate_player_id, pl]));
const excl = showdownRes.diagnostics.excluded?.by_caller ?? 0;
const shortfalls = (p.min_exposure_shortfalls ?? []).length;
console.log(
  `Slate ${showdownRes.slate.id} (${showdownRes.slate.league}/${showdownRes.slate.operator}) | source=${showdownRes.source.name} lineups=${p.lineup_count} unique=${p.unique_players} mean_pts=${p.mean_lineup_points.toFixed(2)}`,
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
for (const l of showdownRes.lineups.slice(0, 3)) {
  console.log(
    `Lineup #${l.rank} | salary=${l.salary} pts=${l.projected_points.toFixed(2)} stack=${l.stack.summary}`,
  );
}
