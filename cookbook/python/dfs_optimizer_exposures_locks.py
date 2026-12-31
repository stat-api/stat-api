# Control player exposures, locks, excludes, and diversity weight — DFS
# Generated from schema/api/examples/dfs-optimizer-exposures-locks.yml — do not edit.
from statapi import StatApi

api = StatApi()  # reads STAT_API_KEY from the environment

# Optimize 8 lineups with exposure bounds and locks
expRes = api.dfs.slates.optimizer_lineups(1126128, {"mode": "fast", "strategy": "none", "lineup_count": 8, "diversity_weight": 0.35, "min_unique_players": 2, "max_player_exposure_pct": 75, "players": [{"slate_player_id": 44186570, "lock": True}, {"slate_player_id": 44186556, "exclude": True}, {"slate_player_id": 44186562, "min_exposure_pct": 50, "max_exposure_pct": 75}, {"slate_player_id": 44186564, "max_exposure_pct": 50}, {"slate_player_id": 44186645, "max_exposure_pct": 100}]})

# Print portfolio diversity metrics and realized player exposures
p = expRes["portfolio"]
d = p["diversity"]
pool_by_id = {pl["slate_player_id"]: pl for pl in expRes["player_pool"]}
excl = expRes["diagnostics"]["excluded"].get("by_caller") or 0
shortfalls = len(p.get("min_exposure_shortfalls") or [])
print(f"Slate {expRes['slate']['id']} ({expRes['slate']['league']}/{expRes['slate']['operator']}) | source={expRes['source']['name']} lineups={p['lineup_count']} unique={p['unique_players']} mean_pts={p['mean_lineup_points']:.2f}")
print(f"Diversity pds={d['composite_diversity_score']:.2f} overlap={p['mean_pairwise_overlap']:.2f} max_overlap={d['max_pair_overlap']} eff_shannon={d['effective_players_shannon']:.2f} excluded={excl} shortfalls={shortfalls}")
sorted_exps = sorted(p["exposures"]["players"], key=lambda e: (-e["lineups"], e["slate_player_id"]))
for e in sorted_exps[:8]:
    pl = pool_by_id.get(e["slate_player_id"])
    e_name = (pl.get("name") or "") if pl is not None else ""
    e_team = (pl.get("team") or "") if pl is not None else ""
    print(f"Exposure {e_name} ({e_team}) | lineups={e['lineups']}/{p['lineup_count']} pct={e['exposure_pct']:.2f}%")
for l in expRes["lineups"][:3]:
    print(f"Lineup #{l['rank']} | salary={l['salary']} pts={l['projected_points']:.2f} stack={l['stack']['summary']}")
