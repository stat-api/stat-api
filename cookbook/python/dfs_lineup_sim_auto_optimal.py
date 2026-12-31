# Generate 20 Optimal GPP Lineups (Zero Config) — DFS
# Generated from schema/api/examples/dfs-sim-auto-optimal.yml — do not edit.
from statapi import StatApi

api = StatApi()  # reads STAT_API_KEY from the environment

# Generate 20 optimal GPP lineups
autoBuild = api.dfs.slates.sim_lineups(1126128, {}, wait=True)

# Print portfolio EV, ROI%, and top lineups
p = autoBuild["portfolio"]
contest = autoBuild.get("contest")
p_payout = p.get("payout")
if contest is None or p_payout is None:
    raise RuntimeError("missing contest or portfolio payout")
print(f"Slate {autoBuild['slate']['id']} | contest {contest['contest_id']} | lineups={p['lineup_count']} ev={p_payout['ev_dollars']:.2f} roi_pct={p_payout['roi_pct']:.2f} diversity={p['diversity']['composite_diversity_score']:.2f}")
for l in autoBuild["lineups"][:5]:
    lp = l.get("payout")
    if lp is None:
        raise RuntimeError("missing lineup payout")
    print(f"SimLineup #{l['rank']} | salary={l['salary']} proj={l['projected_points']:.2f} ev={lp['ev_dollars']:.2f} roi_pct={lp['roi_pct']:.2f} win_pct={lp['win_pct']:.2f}")
