// Target a Flagship Contest's Payouts & Build Contrarian Lineups — DFS
// Generated from schema/api/examples/dfs-contest-payout-to-lineups.yml — do not edit.

export {};

const _env =
  (globalThis as { process?: { env?: Record<string, string | undefined> } }).process?.env ?? {};
const BASE_URL = (_env.STAT_API_BASE_URL ?? 'https://api.stat-api.com').replace(/\/+$/, '');
const API_KEY = _env.STAT_API_KEY ?? '';

// Discover the week's marquee NFL contests
const marqueeResp = await fetch(`${BASE_URL}/api/v1/dfs/marquee?league=nfl&season=2026&week=1`, {
  headers: { Authorization: `Bearer ${API_KEY}` },
});
if (!marqueeResp.ok) throw new Error(`marquee: HTTP ${marqueeResp.status}`);
const marquee = (await marqueeResp.json()) as Record<string, unknown>;
console.log(`marquee: HTTP ${marqueeResp.status}`);

// Inspect the contest's payout curve
const payoutsResp = await fetch(`${BASE_URL}/api/v1/dfs/contests/144526/payouts`, {
  headers: { Authorization: `Bearer ${API_KEY}` },
});
if (!payoutsResp.ok) throw new Error(`payouts: HTTP ${payoutsResp.status}`);
const payouts = (await payoutsResp.json()) as Record<string, unknown>;
console.log(`payouts: HTTP ${payoutsResp.status}`);

// Pull contest-scoped projections
const contestProjectionsResp = await fetch(`${BASE_URL}/api/v1/dfs/contests/144526/projections`, {
  headers: { Authorization: `Bearer ${API_KEY}` },
});
if (!contestProjectionsResp.ok)
  throw new Error(`contestProjections: HTTP ${contestProjectionsResp.status}`);
const contestProjections = (await contestProjectionsResp.json()) as Record<string, unknown>;
console.log(`contestProjections: HTTP ${contestProjectionsResp.status}`);

// Build 20 contrarian SIM lineups for this contest
const lineupsResp = await fetch(`${BASE_URL}/api/v1/dfs/contests/144526/optimizer/lineups`, {
  method: 'POST',
  headers: {
    Authorization: `Bearer ${API_KEY}`,
    'Content-Type': 'application/json',
    Prefer: 'wait',
  },
  body: JSON.stringify({
    count: 20,
    mode: 'sim',
    style: 'contrarian',
    diversity: 0.25,
    max_exposure: 50,
  }),
});
if (!lineupsResp.ok) throw new Error(`lineups: HTTP ${lineupsResp.status}`);
const lineups = (await lineupsResp.json()) as Record<string, unknown>;
console.log(`lineups: HTTP ${lineupsResp.status}`);
