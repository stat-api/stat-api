# Apply mutual-exclusion, membership pool, and capped atomic player groups — DFS
# Generated from schema/api/examples/dfs-optimizer-advanced-groups.yml — do not edit.
from statapi import StatApi

api = StatApi()  # reads STAT_API_KEY from the environment

# Optimize 10 lineups with 3 group idioms and exclusions
groupsRes = api.dfs.slates.optimizer_lineups(1126128, {"mode": "fast", "strategy": "none", "lineup_count": 10, "min_unique_players": 2, "exclude_teams": ["LV"], "exclude_games": [43547], "player_groups": [{"slate_player_ids": [44186556, 44186564], "min_players": 0, "max_players": 1}, {"slate_player_ids": [44186570, 44186568, 44186574], "min_players": 1, "max_players": 2}, {"slate_player_ids": [44186595, 44186568], "max_exposure_pct": 40}]})

# Print exclusion count and realized group exposures
p = groupsRes["portfolio"]
d = p["diversity"]
pool_by_id = {pl["slate_player_id"]: pl for pl in groupsRes["player_pool"]}
excl = groupsRes["diagnostics"]["excluded"].get("by_caller") or 0
shortfalls = len(p.get("min_exposure_shortfalls") or [])
print(f"Slate {groupsRes['slate']['id']} ({groupsRes['slate']['league']}/{groupsRes['slate']['operator']}) | source={groupsRes['source']['name']} lineups={p['lineup_count']} unique={p['unique_players']} mean_pts={p['mean_lineup_points']:.2f}")
print(f"Diversity pds={d['composite_diversity_score']:.2f} overlap={p['mean_pairwise_overlap']:.2f} max_overlap={d['max_pair_overlap']} eff_shannon={d['effective_players_shannon']:.2f} excluded={excl} shortfalls={shortfalls}")
sorted_exps = sorted(p["exposures"]["players"], key=lambda e: (-e["lineups"], e["slate_player_id"]))
for e in sorted_exps[:8]:
    pl = pool_by_id.get(e["slate_player_id"])
    e_name = (pl.get("name") or "") if pl is not None else ""
    e_team = (pl.get("team") or "") if pl is not None else ""
    print(f"Exposure {e_name} ({e_team}) | lineups={e['lineups']}/{p['lineup_count']} pct={e['exposure_pct']:.2f}%")
for l in groupsRes["lineups"][:3]:
    print(f"Lineup #{l['rank']} | salary={l['salary']} pts={l['projected_points']:.2f} stack={l['stack']['summary']}")
