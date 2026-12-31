// Use Game Simulations to Find a Shootout & Stack It — DFS
// Generated from schema/api/examples/dfs-game-sim-to-stacked-lineups.yml — do not edit.

export {};

const _env =
  (globalThis as { process?: { env?: Record<string, string | undefined> } }).process?.env ?? {};
const BASE_URL = (_env.STAT_API_BASE_URL ?? 'https://api.stat-api.com').replace(/\/+$/, '');
const API_KEY = _env.STAT_API_KEY ?? '';

// Simulate an NFL game to inspect shootout upside
const gameSimResp = await fetch(`${BASE_URL}/api/v1/sim/nfl/run`, {
  method: 'POST',
  headers: {
    Authorization: `Bearer ${API_KEY}`,
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    game_id: 43418,
    n_draws: 1000,
    include: {
      summary: true,
      distributions: true,
      scorebox: false,
      pbp: false,
    },
  }),
});
if (!gameSimResp.ok) throw new Error(`gameSim: HTTP ${gameSimResp.status}`);
const gameSim = (await gameSimResp.json()) as Record<string, unknown>;
console.log(`gameSim: HTTP ${gameSimResp.status}`);

// Build stacked lineups weighted toward a shootout
const stackedBuildResp = await fetch(`${BASE_URL}/api/v1/dfs/slates/96108/optimizer/lineups`, {
  method: 'POST',
  headers: {
    Authorization: `Bearer ${API_KEY}`,
    'Content-Type': 'application/json',
    Prefer: 'wait',
  },
  body: JSON.stringify({
    count: 20,
    mode: 'sim',
    style: 'balanced',
    diversity: 0.25,
    max_exposure: 50,
    stacks: [
      {
        positions: ['QB', 'WR', 'WR|TE'],
        teams: ['BUF'],
        bring_back: 1,
        bring_back_positions: ['WR', 'TE'],
        min_exposure: 40,
      },
    ],
    scenarios: [
      {
        game_id: 43408,
        custom: [
          {
            label: 'Shootout (55+ pts)',
            probability_pct: 45,
            filters: [
              {
                metric: 'total_points',
                op: 'gte',
                value: 55,
              },
            ],
          },
        ],
      },
    ],
  }),
});
if (!stackedBuildResp.ok) throw new Error(`stackedBuild: HTTP ${stackedBuildResp.status}`);
const stackedBuild = (await stackedBuildResp.json()) as Record<string, unknown>;
console.log(`stackedBuild: HTTP ${stackedBuildResp.status}`);

// Re-pick top 1% ceiling lineups in under 50ms
const repickedPoolId =
  (stackedBuild.sim as { versions?: { pool_id?: string } } | undefined)?.versions?.pool_id ?? '';
if (!repickedPoolId) throw new Error('missing sim.versions.pool_id from stackedBuild');
const repickedResp = await fetch(`${BASE_URL}/api/v1/dfs/slates/96108/optimizer/lineups`, {
  method: 'POST',
  headers: {
    Authorization: `Bearer ${API_KEY}`,
    'Content-Type': 'application/json',
    Prefer: 'wait',
  },
  body: JSON.stringify({
    pool_id: repickedPoolId,
    ...{
      count: 10,
      sort_by: 'top_1_pct',
      diversity: 0.35,
      max_exposure: 35,
    },
  }),
});
if (!repickedResp.ok) throw new Error(`repicked: HTTP ${repickedResp.status}`);
const repicked = (await repickedResp.json()) as Record<string, unknown>;
console.log(`repicked: HTTP ${repickedResp.status}`);
