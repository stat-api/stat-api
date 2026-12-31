# Late-swap a DraftKings Contest Entries CSV with live actual points — DFS
# Generated from schema/api/examples/dfs-optimizer-csv-late-swap.yml — do not edit.
from statapi import StatApi

api = StatApi()  # reads STAT_API_KEY from the environment

# Run CSV late swap with live actual points and gain threshold
csvSwapRes = api.dfs.slates.optimizer_late_swap(1126128, {"mode": "fast", "entries_csv": "Entry ID,Contest Name,Contest ID,Entry Fee,QB,RB,RB,WR,WR,WR,TE,FLEX,DST\n1001,NFL Classic,55501,$20,44850801,44850924,44850868,44851106,44851102,44851304,44851490,44850860,44851708\n1002,NFL Classic,55501,$20,44850801,44850924,44850868,44851164,44851102,44851304,44851490,44850860,44851708\n", "as_of": "2025-01-01T00:00:00Z", "locked_game_ids": [43545], "live_actual_points": {"44186568": 19.8, "44186595": 24.4}, "min_projection_gain": 0.5})

# Print swap decisions and patched upload CSV
def _nz(v: float) -> float: return 0.0 if abs(v) < 0.005 else v
p = csvSwapRes["portfolio"]
swapped_cnt = p.get("swapped_count") or 0
held_cnt = p.get("held_count") or 0
total_gain = _nz(p.get("total_projection_gain") or 0.0)
print(f"Slate {csvSwapRes['slate']['id']} | entries={len(csvSwapRes['lineups'])} swapped={swapped_cnt} held={held_cnt} total_gain={total_gain:.2f}")
for l in csvSwapRes["lineups"]:
    hold_pts = l.get("hold_projected_points") if l.get("hold_projected_points") is not None else l["projected_points"]
    gain_pts = _nz(l.get("projection_gain") or 0.0)
    locked_cnt = len(l.get("locked_slots") or [])
    print(f"Entry {l.get('entry_id') or 'entry'} | action={l.get('action') or ''} salary={l['salary']} hold={hold_pts:.2f} proj={l['projected_points']:.2f} gain={gain_pts:.2f} locked_slots={locked_cnt}")
patched_raw = csvSwapRes.get("patched_upload_csv") or ""
patched_lines = [s.rstrip("\r") for s in patched_raw.split("\n") if s.rstrip("\r")]
print(f"PatchedCSV lines={len(patched_lines)}")
for line in patched_lines[:5]:
    print(line)
