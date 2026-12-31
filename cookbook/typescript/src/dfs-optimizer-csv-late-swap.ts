// Late-swap a DraftKings Contest Entries CSV with live actual points — DFS
// Generated from schema/api/examples/dfs-optimizer-csv-late-swap.yml — do not edit.

import { StatApi } from '@stat-api/client';

const api = new StatApi(); // reads STAT_API_KEY from the environment

// Run CSV late swap with live actual points and gain threshold
const csvSwapRes = await api.dfs.slates.optimizerLateSwap(1126128, {
  mode: 'fast',
  entries_csv:
    'Entry ID,Contest Name,Contest ID,Entry Fee,QB,RB,RB,WR,WR,WR,TE,FLEX,DST\n1001,NFL Classic,55501,$20,44850801,44850924,44850868,44851106,44851102,44851304,44851490,44850860,44851708\n1002,NFL Classic,55501,$20,44850801,44850924,44850868,44851164,44851102,44851304,44851490,44850860,44851708\n',
  as_of: '2025-01-01T00:00:00Z',
  locked_game_ids: [43545],
  live_actual_points: { '44186568': 19.8, '44186595': 24.4 },
  min_projection_gain: 0.5,
});

// Print swap decisions and patched upload CSV
const _nz = (v: number) => (Math.abs(v) < 0.005 ? 0 : v);
const swappedCnt = csvSwapRes.portfolio.swapped_count ?? 0;
const heldCnt = csvSwapRes.portfolio.held_count ?? 0;
const totalGain = _nz(csvSwapRes.portfolio.total_projection_gain ?? 0);
console.log(
  `Slate ${csvSwapRes.slate.id} | entries=${csvSwapRes.lineups.length} swapped=${swappedCnt} held=${heldCnt} total_gain=${totalGain.toFixed(2)}`,
);
for (const l of csvSwapRes.lineups) {
  const holdPts = l.hold_projected_points ?? l.projected_points;
  const gainPts = _nz(l.projection_gain ?? 0);
  console.log(
    `Entry ${l.entry_id ?? 'entry'} | action=${l.action ?? ''} salary=${l.salary} hold=${holdPts.toFixed(2)} proj=${l.projected_points.toFixed(2)} gain=${gainPts.toFixed(2)} locked_slots=${(l.locked_slots ?? []).length}`,
  );
}
const patchedLines = (csvSwapRes.patched_upload_csv ?? '')
  .split('\n')
  .map((s) => s.replace(/\r$/, ''))
  .filter((s) => s.length > 0);
console.log(`PatchedCSV lines=${patchedLines.length}`);
for (const line of patchedLines.slice(0, 5)) console.log(line);
