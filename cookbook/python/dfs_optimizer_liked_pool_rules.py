# Restrict builds to a curated liked-players pool with FLEX and team rules — DFS
# Generated from schema/api/examples/dfs-optimizer-liked-pool-rules.yml — do not edit.
from statapi import StatApi

api = StatApi()  # reads STAT_API_KEY from the environment

# Build 5 lineups from the curated liked/locked pool
likedRes = api.dfs.slates.optimizer_lineups(1126128, {"mode": "fast", "strategy": "none", "lineup_count": 5, "liked_players_only": True, "lineup_min_salary": 49000, "lineup_max_players_per_team": 3, "lineup_flex_positions": ["WR", "TE"], "lineup_allow_defense_vs_offense": False, "min_unique_players": 2, "players": [{"slate_player_id": 44186595, "lock": True}, {"slate_player_id": 44186556, "like": True, "max_exposure_pct": 70}, {"slate_player_id": 44186567, "like": True}, {"slate_player_id": 44186645, "like": True}, {"slate_player_id": 44186564, "like": True}, {"slate_player_id": 44186562, "like": True}, {"slate_player_id": 44186596, "like": True}, {"slate_player_id": 44186554, "like": True}, {"slate_player_id": 44186570, "like": True}, {"slate_player_id": 44186568, "like": True}, {"slate_player_id": 44186574, "like": True}, {"slate_player_id": 44186641, "like": True}, {"slate_player_id": 44186789, "like": True}, {"slate_player_id": 44186860, "like": True}, {"slate_player_id": 44186666, "like": True}, {"slate_player_id": 44187005, "like": True}, {"slate_player_id": 44187045, "like": True}, {"slate_player_id": 44187052, "like": True}]})

# Print slot-by-slot lineups verifying FLEX eligibility
p = likedRes["portfolio"]
pool_by_id = {pl["slate_player_id"]: pl for pl in likedRes["player_pool"]}
mean_sal = p.get("mean_salary") or 0.0
print(f"Slate {likedRes['slate']['id']} ({likedRes['slate']['league']}/{likedRes['slate']['operator']}) | lineups={p['lineup_count']} unique={p['unique_players']} mean_pts={p['mean_lineup_points']:.2f} mean_sal={mean_sal:.2f}")
for l in likedRes["lineups"][:5]:
    print(f"Lineup #{l['rank']} | salary={l['salary']} pts={l['projected_points']:.2f} stack={l['stack']['summary']}")
    seat_parts: list[str] = []
    for s in l["seats"]:
        pl = pool_by_id.get(s["slate_player_id"])
        s_name = (pl.get("name") or "") if pl is not None else ""
        s_team = (pl.get("team") or "") if pl is not None else ""
        s_pos = pl["base_position"] if pl is not None else ""
        seat_parts.append(f"{s['slot']}:{s_name}({s_team},{s_pos})")
    print(f"  Seats: {' '.join(seat_parts)}")
