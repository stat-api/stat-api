// Enforce targeted multi-team stacks with filtered bring-backs — DFS
// Generated from schema/api/examples/dfs-optimizer-multi-stacks.yml — do not edit.

import { StatApi } from '@stat-api/client';

const api = new StatApi(); // reads STAT_API_KEY from the environment

// Optimize 5 lineups with primary + secondary team stacks
const multiStackRes = await api.dfs.slates.optimizerLineups(1126128, {
  mode: 'fast',
  strategy: 'none',
  lineup_count: 5,
  diversity_weight: 0.25,
  min_unique_players: 2,
  lineup_allow_defense_vs_offense: false,
  lineup_stacks: [
    {
      teams: ['NO', 'SF', 'DAL'],
      positions: ['QB', 'WR'],
      bring_back_count: 1,
      bring_back_positions: ['WR', 'RB'],
    },
    { positions: ['WR', 'TE'] },
  ],
});

// Print full slot assignments for multi-stacked lineups
const p = multiStackRes.portfolio;
const poolById = new Map(multiStackRes.player_pool.map((pl) => [pl.slate_player_id, pl]));
console.log(
  `Slate ${multiStackRes.slate.id} (${multiStackRes.slate.league}/${multiStackRes.slate.operator}) | lineups=${p.lineup_count} unique=${p.unique_players} mean_pts=${p.mean_lineup_points.toFixed(2)} mean_sal=${(p.mean_salary ?? 0).toFixed(2)}`,
);
for (const l of multiStackRes.lineups.slice(0, 5)) {
  console.log(
    `Lineup #${l.rank} | salary=${l.salary} pts=${l.projected_points.toFixed(2)} stack=${l.stack.summary}`,
  );
  const seatText = l.seats
    .map((s) => {
      const pl = poolById.get(s.slate_player_id);
      return `${s.slot}:${pl?.name ?? ''}(${pl?.team ?? ''},${pl?.base_position ?? ''})`;
    })
    .join(' ');
  console.log(`  Seats: ${seatText}`);
}
