# Reweight game scenarios and add custom shootout branches — DFS
# Generated from schema/api/examples/dfs-sim-custom-scenarios.yml — do not edit.
from statapi import StatApi

api = StatApi()  # reads STAT_API_KEY from the environment

# Run SIM build with weighted & custom game scenarios
scenarioBuild = api.dfs.slates.sim_lineups(1126128, {"contest_type": "gpp", "lineup_count": 5, "sim_game_runs": 200, "sim_seed": 42, "scenarios": [{"game_id": 43545, "probabilities_pct": {"1": 40, "2": 15}, "custom": [{"label": "High-Total Shootout", "probability_pct": 25, "filters": [{"metric": "total_points", "op": "gte", "value": 52.5}]}]}]}, wait=True)

# Print scenario-weighted portfolio EV, ROI%, and top lineups
p = scenarioBuild["portfolio"]
contest = scenarioBuild.get("contest")
p_payout = p.get("payout")
if contest is None or p_payout is None:
    raise RuntimeError("missing contest or portfolio payout")
print(f"Slate {scenarioBuild['slate']['id']} | contest {contest['contest_id']} | lineups={p['lineup_count']} ev={p_payout['ev_dollars']:.2f} roi_pct={p_payout['roi_pct']:.2f} diversity={p['diversity']['composite_diversity_score']:.2f}")
for l in scenarioBuild["lineups"][:5]:
    lp = l.get("payout")
    if lp is None:
        raise RuntimeError("missing lineup payout")
    print(f"SimLineup #{l['rank']} | salary={l['salary']} proj={l['projected_points']:.2f} ev={lp['ev_dollars']:.2f} roi_pct={lp['roi_pct']:.2f} win_pct={lp['win_pct']:.2f}")
