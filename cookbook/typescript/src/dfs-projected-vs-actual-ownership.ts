// Audit Projected vs Actual Contest Ownership — DFS
// Generated from schema/api/examples/dfs-projected-vs-actual-ownership.yml — do not edit.

export {};

const _env =
  (globalThis as { process?: { env?: Record<string, string | undefined> } }).process?.env ?? {};
const BASE_URL = (_env.STAT_API_BASE_URL ?? 'https://api.stat-api.com').replace(/\/+$/, '');
const API_KEY = _env.STAT_API_KEY ?? '';

// Pull pre-lock projected ownership for the slate
const projectedOwnResp = await fetch(`${BASE_URL}/api/v1/dfs/slates/96108/ownership`, {
  headers: { Authorization: `Bearer ${API_KEY}` },
});
if (!projectedOwnResp.ok) throw new Error(`projectedOwn: HTTP ${projectedOwnResp.status}`);
const projectedOwn = (await projectedOwnResp.json()) as Record<string, unknown>;
console.log(`projectedOwn: HTTP ${projectedOwnResp.status}`);

// Pull actual post-lock ownership for the flagship contest
const actualOwnResp = await fetch(`${BASE_URL}/api/v1/dfs/contests/144526/ownership`, {
  headers: { Authorization: `Bearer ${API_KEY}` },
});
if (!actualOwnResp.ok) throw new Error(`actualOwn: HTTP ${actualOwnResp.status}`);
const actualOwn = (await actualOwnResp.json()) as Record<string, unknown>;
console.log(`actualOwn: HTTP ${actualOwnResp.status}`);

// Compare flagship GPP vs cash ownership on the slate
const crossContestOwnResp = await fetch(
  `${BASE_URL}/api/v1/dfs/slates/96108/contest-ownership?contest=144526&mode=percentage`,
  {
    headers: { Authorization: `Bearer ${API_KEY}` },
  },
);
if (!crossContestOwnResp.ok) throw new Error(`crossContestOwn: HTTP ${crossContestOwnResp.status}`);
const crossContestOwn = (await crossContestOwnResp.json()) as Record<string, unknown>;
console.log(`crossContestOwn: HTTP ${crossContestOwnResp.status}`);
