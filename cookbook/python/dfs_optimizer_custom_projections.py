# Bring your own player projections and exposure overrides — DFS
# Generated from schema/api/examples/dfs-optimizer-custom-projections.yml — do not edit.
from statapi import StatApi

api = StatApi()  # reads STAT_API_KEY from the environment

# Optimize 5 lineups from caller-supplied projections
byopRes = api.dfs.slates.optimizer_lineups(1126128, {"mode": "fast", "strategy": "none", "lineup_count": 5, "min_unique_players": 2, "players": [{"slate_player_id": 44186567, "projected_points": 25, "max_exposure_pct": 70}, {"slate_player_id": 44186595, "projected_points": 22, "min_exposure_pct": 30}, {"slate_player_id": 44186556, "projected_points": 24.5, "max_exposure_pct": 60}, {"slate_player_id": 44186645, "projected_points": 19.5}, {"slate_player_id": 44186564, "projected_points": 20.5}, {"slate_player_id": 44186562, "projected_points": 21}, {"slate_player_id": 44186596, "projected_points": 16}, {"slate_player_id": 44186554, "projected_points": 24}, {"slate_player_id": 44186570, "projected_points": 23.5, "min_exposure_pct": 40}, {"slate_player_id": 44186568, "projected_points": 19}, {"slate_player_id": 44186574, "projected_points": 18.5}, {"slate_player_id": 44186641, "projected_points": 13.5}, {"slate_player_id": 44186789, "projected_points": 11.5}, {"slate_player_id": 44186860, "projected_points": 9}, {"slate_player_id": 44186666, "projected_points": 14}, {"slate_player_id": 44187005, "projected_points": 9.5}, {"slate_player_id": 44187045, "projected_points": 9}, {"slate_player_id": 44187052, "projected_points": 7.5}]})

# Print caller-source portfolio and exposures
p = byopRes["portfolio"]
d = p["diversity"]
pool_by_id = {pl["slate_player_id"]: pl for pl in byopRes["player_pool"]}
excl = byopRes["diagnostics"]["excluded"].get("by_caller") or 0
shortfalls = len(p.get("min_exposure_shortfalls") or [])
print(f"Slate {byopRes['slate']['id']} ({byopRes['slate']['league']}/{byopRes['slate']['operator']}) | source={byopRes['source']['name']} lineups={p['lineup_count']} unique={p['unique_players']} mean_pts={p['mean_lineup_points']:.2f}")
print(f"Diversity pds={d['composite_diversity_score']:.2f} overlap={p['mean_pairwise_overlap']:.2f} max_overlap={d['max_pair_overlap']} eff_shannon={d['effective_players_shannon']:.2f} excluded={excl} shortfalls={shortfalls}")
sorted_exps = sorted(p["exposures"]["players"], key=lambda e: (-e["lineups"], e["slate_player_id"]))
for e in sorted_exps[:8]:
    pl = pool_by_id.get(e["slate_player_id"])
    e_name = (pl.get("name") or "") if pl is not None else ""
    e_team = (pl.get("team") or "") if pl is not None else ""
    print(f"Exposure {e_name} ({e_team}) | lineups={e['lineups']}/{p['lineup_count']} pct={e['exposure_pct']:.2f}%")
for l in byopRes["lineups"][:3]:
    print(f"Lineup #{l['rank']} | salary={l['salary']} pts={l['projected_points']:.2f} stack={l['stack']['summary']}")
