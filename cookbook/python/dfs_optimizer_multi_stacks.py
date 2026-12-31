# Enforce targeted multi-team stacks with filtered bring-backs — DFS
# Generated from schema/api/examples/dfs-optimizer-multi-stacks.yml — do not edit.
from statapi import StatApi

api = StatApi()  # reads STAT_API_KEY from the environment

# Optimize 5 lineups with primary + secondary team stacks
multiStackRes = api.dfs.slates.optimizer_lineups(1126128, {"mode": "fast", "strategy": "none", "lineup_count": 5, "diversity_weight": 0.25, "min_unique_players": 2, "lineup_allow_defense_vs_offense": False, "lineup_stacks": [{"teams": ["NO", "SF", "DAL"], "positions": ["QB", "WR"], "bring_back_count": 1, "bring_back_positions": ["WR", "RB"]}, {"positions": ["WR", "TE"]}]})

# Print full slot assignments for multi-stacked lineups
p = multiStackRes["portfolio"]
pool_by_id = {pl["slate_player_id"]: pl for pl in multiStackRes["player_pool"]}
mean_sal = p.get("mean_salary") or 0.0
print(f"Slate {multiStackRes['slate']['id']} ({multiStackRes['slate']['league']}/{multiStackRes['slate']['operator']}) | lineups={p['lineup_count']} unique={p['unique_players']} mean_pts={p['mean_lineup_points']:.2f} mean_sal={mean_sal:.2f}")
for l in multiStackRes["lineups"][:5]:
    print(f"Lineup #{l['rank']} | salary={l['salary']} pts={l['projected_points']:.2f} stack={l['stack']['summary']}")
    seat_parts: list[str] = []
    for s in l["seats"]:
        pl = pool_by_id.get(s["slate_player_id"])
        s_name = (pl.get("name") or "") if pl is not None else ""
        s_team = (pl.get("team") or "") if pl is not None else ""
        s_pos = pl["base_position"] if pl is not None else ""
        seat_parts.append(f"{s['slot']}:{s_name}({s_team},{s_pos})")
    print(f"  Seats: {' '.join(seat_parts)}")
