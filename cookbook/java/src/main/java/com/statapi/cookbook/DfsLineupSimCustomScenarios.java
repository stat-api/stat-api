// Reweight game scenarios and add custom shootout branches — DFS
// Generated from schema/api/examples/dfs-sim-custom-scenarios.yml — do not edit.
package com.statapi.cookbook;

import com.statapi.*;
import com.statapi.dfs.*;
import java.util.*;

public final class DfsLineupSimCustomScenarios {
    public static void main(String[] args) {
        StatApi api = new StatApi(); // reads STAT_API_KEY from the environment

        // Run SIM build with weighted & custom game scenarios
        DfsLineups.SimLineupsResponse scenarioBuild = api.dfs().slates().simLineups(1126128L, new DfsLineups.SimLineupsRequest().contestType("gpp").lineupCount(5).simGameRuns(200).simSeed(42L).scenarios(List.of(new DfsLineups.GameScenarioInput().gameId(43545L).probabilitiesPct(Json.parse("{\"1\":40,\"2\":15}")).custom(List.of(new DfsLineups.CustomGameScenarioInput().label("High-Total Shootout").probabilityPct(25.0).filters(List.of(new DfsLineups.ScenarioFilterPredicate().metric("total_points").op("gte").value(52.5))))))), new DfsLineups.SimRequestOptions().wait(true));

        // Print scenario-weighted portfolio EV, ROI%, and top lineups
        DfsLineups.PortfolioModel p = scenarioBuild.portfolio();
        System.out.println(String.format(Locale.US, "Slate %d | contest %d | lineups=%d ev=%.2f roi_pct=%.2f diversity=%.2f", scenarioBuild.slate().id(), scenarioBuild.contest().contestId(), p.lineupCount(), p.payout().evDollars(), p.payout().roiPct(), p.diversity().compositeDiversityScore()));
        for (int i = 0; i < Math.min(5, scenarioBuild.lineups().size()); i++) {
            DfsLineups.BuiltLineupModel l = scenarioBuild.lineups().get(i);
            System.out.println(String.format(Locale.US, "SimLineup #%d | salary=%d proj=%.2f ev=%.2f roi_pct=%.2f win_pct=%.2f", l.rank(), l.salary(), l.projectedPoints(), l.payout().evDollars(), l.payout().roiPct(), l.payout().winPct()));
        }

    }
}
