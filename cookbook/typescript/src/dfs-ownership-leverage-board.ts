// Build a Pre-Lock Ownership Leverage Board — DFS
// Generated from schema/api/examples/dfs-ownership-leverage-board.yml — do not edit.

export {};

const _env =
  (globalThis as { process?: { env?: Record<string, string | undefined> } }).process?.env ?? {};
const BASE_URL = (_env.STAT_API_BASE_URL ?? 'https://api.stat-api.com').replace(/\/+$/, '');
const API_KEY = _env.STAT_API_KEY ?? '';

// Find the NFL Sunday Main slate
const slatesResp = await fetch(
  `${BASE_URL}/api/v1/dfs/slates?date=2026-09-13&league=nfl&operator=draftkings`,
  {
    headers: { Authorization: `Bearer ${API_KEY}` },
  },
);
if (!slatesResp.ok) throw new Error(`slates: HTTP ${slatesResp.status}`);
const slates = (await slatesResp.json()) as Record<string, unknown>;
console.log(`slates: HTTP ${slatesResp.status}`);

// Pull slate player projections
const projectionsResp = await fetch(`${BASE_URL}/api/v1/dfs/slates/96108/projections`, {
  headers: { Authorization: `Bearer ${API_KEY}` },
});
if (!projectionsResp.ok) throw new Error(`projections: HTTP ${projectionsResp.status}`);
const projections = (await projectionsResp.json()) as Record<string, unknown>;
console.log(`projections: HTTP ${projectionsResp.status}`);

// Pull pre-lock projected ownership
const ownershipResp = await fetch(`${BASE_URL}/api/v1/dfs/slates/96108/ownership`, {
  headers: { Authorization: `Bearer ${API_KEY}` },
});
if (!ownershipResp.ok) throw new Error(`ownership: HTTP ${ownershipResp.status}`);
const ownership = (await ownershipResp.json()) as Record<string, unknown>;
console.log(`ownership: HTTP ${ownershipResp.status}`);
