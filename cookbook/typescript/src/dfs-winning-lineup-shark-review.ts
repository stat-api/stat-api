// Reverse-Engineer Winning Lineups & Scout Sharks — DFS
// Generated from schema/api/examples/dfs-winning-lineup-shark-review.yml — do not edit.

export {};

const _env =
  (globalThis as { process?: { env?: Record<string, string | undefined> } }).process?.env ?? {};
const BASE_URL = (_env.STAT_API_BASE_URL ?? 'https://api.stat-api.com').replace(/\/+$/, '');
const API_KEY = _env.STAT_API_KEY ?? '';

// Find a completed marquee contest
const marqueeResp = await fetch(`${BASE_URL}/api/v1/dfs/marquee?league=nfl&season=2026&week=1`, {
  headers: { Authorization: `Bearer ${API_KEY}` },
});
if (!marqueeResp.ok) throw new Error(`marquee: HTTP ${marqueeResp.status}`);
const marquee = (await marqueeResp.json()) as Record<string, unknown>;
console.log(`marquee: HTTP ${marqueeResp.status}`);

// Pull the top-25 contest standings
const standingsResp = await fetch(`${BASE_URL}/api/v1/dfs/contests/144526/standings?limit=25`, {
  headers: { Authorization: `Bearer ${API_KEY}` },
});
if (!standingsResp.ok) throw new Error(`standings: HTTP ${standingsResp.status}`);
const standings = (await standingsResp.json()) as Record<string, unknown>;
console.log(`standings: HTTP ${standingsResp.status}`);

// Pull full actual contest ownership
const contestOwnershipResp = await fetch(`${BASE_URL}/api/v1/dfs/contests/144526/ownership`, {
  headers: { Authorization: `Bearer ${API_KEY}` },
});
if (!contestOwnershipResp.ok)
  throw new Error(`contestOwnership: HTTP ${contestOwnershipResp.status}`);
const contestOwnership = (await contestOwnershipResp.json()) as Record<string, unknown>;
console.log(`contestOwnership: HTTP ${contestOwnershipResp.status}`);

// Inspect every lineup entered by the winner
const winnerLineupsResp = await fetch(
  `${BASE_URL}/api/v1/dfs/contests/144526/users/jwussow28/lineups`,
  {
    headers: { Authorization: `Bearer ${API_KEY}` },
  },
);
if (!winnerLineupsResp.ok) throw new Error(`winnerLineups: HTTP ${winnerLineupsResp.status}`);
const winnerLineups = (await winnerLineupsResp.json()) as Record<string, unknown>;
console.log(`winnerLineups: HTTP ${winnerLineupsResp.status}`);
