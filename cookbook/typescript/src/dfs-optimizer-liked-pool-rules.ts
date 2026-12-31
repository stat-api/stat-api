// Restrict builds to a curated liked-players pool with FLEX and team rules — DFS
// Generated from schema/api/examples/dfs-optimizer-liked-pool-rules.yml — do not edit.

import { StatApi } from '@stat-api/client';

const api = new StatApi(); // reads STAT_API_KEY from the environment

// Build 5 lineups from the curated liked/locked pool
const likedRes = await api.dfs.slates.optimizerLineups(1126128, {
  mode: 'fast',
  strategy: 'none',
  lineup_count: 5,
  liked_players_only: true,
  lineup_min_salary: 49000,
  lineup_max_players_per_team: 3,
  lineup_flex_positions: ['WR', 'TE'],
  lineup_allow_defense_vs_offense: false,
  min_unique_players: 2,
  players: [
    { slate_player_id: 44186595, lock: true },
    { slate_player_id: 44186556, like: true, max_exposure_pct: 70 },
    { slate_player_id: 44186567, like: true },
    { slate_player_id: 44186645, like: true },
    { slate_player_id: 44186564, like: true },
    { slate_player_id: 44186562, like: true },
    { slate_player_id: 44186596, like: true },
    { slate_player_id: 44186554, like: true },
    { slate_player_id: 44186570, like: true },
    { slate_player_id: 44186568, like: true },
    { slate_player_id: 44186574, like: true },
    { slate_player_id: 44186641, like: true },
    { slate_player_id: 44186789, like: true },
    { slate_player_id: 44186860, like: true },
    { slate_player_id: 44186666, like: true },
    { slate_player_id: 44187005, like: true },
    { slate_player_id: 44187045, like: true },
    { slate_player_id: 44187052, like: true },
  ],
});

// Print slot-by-slot lineups verifying FLEX eligibility
const p = likedRes.portfolio;
const poolById = new Map(likedRes.player_pool.map((pl) => [pl.slate_player_id, pl]));
console.log(
  `Slate ${likedRes.slate.id} (${likedRes.slate.league}/${likedRes.slate.operator}) | lineups=${p.lineup_count} unique=${p.unique_players} mean_pts=${p.mean_lineup_points.toFixed(2)} mean_sal=${(p.mean_salary ?? 0).toFixed(2)}`,
);
for (const l of likedRes.lineups.slice(0, 5)) {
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
