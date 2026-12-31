// Refresh Projections on Late News & Late-Swap Entries CSV — DFS
// Generated from schema/api/examples/dfs-late-news-refresh-swap.yml — do not edit.

export {};

const _env =
  (globalThis as { process?: { env?: Record<string, string | undefined> } }).process?.env ?? {};
const BASE_URL = (_env.STAT_API_BASE_URL ?? 'https://api.stat-api.com').replace(/\/+$/, '');
const API_KEY = _env.STAT_API_KEY ?? '';

// Pull refreshed slate projections after late news
const latestProjectionsResp = await fetch(`${BASE_URL}/api/v1/dfs/slates/96108/projections`, {
  headers: { Authorization: `Bearer ${API_KEY}` },
});
if (!latestProjectionsResp.ok)
  throw new Error(`latestProjections: HTTP ${latestProjectionsResp.status}`);
const latestProjections = (await latestProjectionsResp.json()) as Record<string, unknown>;
console.log(`latestProjections: HTTP ${latestProjectionsResp.status}`);

// Late-swap unlocked slots in your Entries CSV
const swappedResp = await fetch(`${BASE_URL}/api/v1/dfs/slates/96108/optimizer/lineups`, {
  method: 'POST',
  headers: {
    Authorization: `Bearer ${API_KEY}`,
    'Content-Type': 'application/json',
    Prefer: 'wait',
  },
  body: JSON.stringify({
    mode: 'optimizer',
    min_points_gain: 0.5,
    entries_csv:
      "Entry ID,Contest Name,Contest ID,Entry Fee,QB,RB,RB,WR,WR,WR,TE,FLEX,DST\n4401928311,NFL $3.5M Millionaire,193028206,$5,Josh Allen (1214101),Jahmyr Gibbs (1214154),Bijan Robinson (1214160),Ja'Marr Chase (1214201),Nico Collins (1214215),Zay Flowers (1214228),Trey McBride (1214301),Khalil Shakir (1214240),Texans (1214401)",
  }),
});
if (!swappedResp.ok) throw new Error(`swapped: HTTP ${swappedResp.status}`);
const swapped = (await swappedResp.json()) as Record<string, unknown>;
console.log(`swapped: HTTP ${swappedResp.status}`);
