# Build NFL Showdown CPT/FLEX lineups with salary leave and seat controls — DFS
# Generated from schema/api/examples/dfs-optimizer-showdown-captain.yml — do not edit.
from statapi import StatApi

api = StatApi()  # reads STAT_API_KEY from the environment

# Optimize 5 PIT @ CIN Showdown Captain lineups
showdownRes = api.dfs.slates.optimizer_lineups(1179681, {"mode": "fast", "strategy": "none", "lineup_count": 5, "lineup_min_salary": 46500, "lineup_allow_defense_vs_offense": True, "diversity_weight": 0.35, "min_unique_players": 2, "max_player_exposure_pct": 80, "players": [{"slate_player_id": 44296671, "lock": True}, {"slate_player_id": 44296708, "exclude": True}, {"slate_player_id": 44296679, "min_exposure_pct": 60}, {"slate_player_id": 44296690, "max_exposure_pct": 40}]})

# Print Showdown exposures and ranked rosters
p = showdownRes["portfolio"]
d = p["diversity"]
pool_by_id = {pl["slate_player_id"]: pl for pl in showdownRes["player_pool"]}
excl = showdownRes["diagnostics"]["excluded"].get("by_caller") or 0
shortfalls = len(p.get("min_exposure_shortfalls") or [])
print(f"Slate {showdownRes['slate']['id']} ({showdownRes['slate']['league']}/{showdownRes['slate']['operator']}) | source={showdownRes['source']['name']} lineups={p['lineup_count']} unique={p['unique_players']} mean_pts={p['mean_lineup_points']:.2f}")
print(f"Diversity pds={d['composite_diversity_score']:.2f} overlap={p['mean_pairwise_overlap']:.2f} max_overlap={d['max_pair_overlap']} eff_shannon={d['effective_players_shannon']:.2f} excluded={excl} shortfalls={shortfalls}")
sorted_exps = sorted(p["exposures"]["players"], key=lambda e: (-e["lineups"], e["slate_player_id"]))
for e in sorted_exps[:8]:
    pl = pool_by_id.get(e["slate_player_id"])
    e_name = (pl.get("name") or "") if pl is not None else ""
    e_team = (pl.get("team") or "") if pl is not None else ""
    print(f"Exposure {e_name} ({e_team}) | lineups={e['lineups']}/{p['lineup_count']} pct={e['exposure_pct']:.2f}%")
for l in showdownRes["lineups"][:3]:
    print(f"Lineup #{l['rank']} | salary={l['salary']} pts={l['projected_points']:.2f} stack={l['stack']['summary']}")
