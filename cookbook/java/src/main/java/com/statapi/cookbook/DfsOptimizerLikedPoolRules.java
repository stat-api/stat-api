// Restrict builds to a curated liked-players pool with FLEX and team rules — DFS
// Generated from schema/api/examples/dfs-optimizer-liked-pool-rules.yml — do not edit.
package com.statapi.cookbook;

import com.statapi.*;
import com.statapi.dfs.*;
import java.util.*;

public final class DfsOptimizerLikedPoolRules {
    public static void main(String[] args) {
        StatApi api = new StatApi(); // reads STAT_API_KEY from the environment

        // Build 5 lineups from the curated liked/locked pool
        DfsLineups.SimLineupsResponse likedRes = api.dfs().slates().optimizerLineups(1126128L, new DfsLineups.OptimizerLineupsRequest().mode("fast").strategy("none").lineupCount(5).likedPlayersOnly(true).lineupMinSalary(49000).lineupMaxPlayersPerTeam(3).lineupFlexPositions(List.of("WR", "TE")).lineupAllowDefenseVsOffense(false).minUniquePlayers(2).players(List.of(new DfsLineups.OptimizerPlayerControls().slatePlayerId(44186595L).lock(true), new DfsLineups.OptimizerPlayerControls().slatePlayerId(44186556L).like(true).maxExposurePct(70.0), new DfsLineups.OptimizerPlayerControls().slatePlayerId(44186567L).like(true), new DfsLineups.OptimizerPlayerControls().slatePlayerId(44186645L).like(true), new DfsLineups.OptimizerPlayerControls().slatePlayerId(44186564L).like(true), new DfsLineups.OptimizerPlayerControls().slatePlayerId(44186562L).like(true), new DfsLineups.OptimizerPlayerControls().slatePlayerId(44186596L).like(true), new DfsLineups.OptimizerPlayerControls().slatePlayerId(44186554L).like(true), new DfsLineups.OptimizerPlayerControls().slatePlayerId(44186570L).like(true), new DfsLineups.OptimizerPlayerControls().slatePlayerId(44186568L).like(true), new DfsLineups.OptimizerPlayerControls().slatePlayerId(44186574L).like(true), new DfsLineups.OptimizerPlayerControls().slatePlayerId(44186641L).like(true), new DfsLineups.OptimizerPlayerControls().slatePlayerId(44186789L).like(true), new DfsLineups.OptimizerPlayerControls().slatePlayerId(44186860L).like(true), new DfsLineups.OptimizerPlayerControls().slatePlayerId(44186666L).like(true), new DfsLineups.OptimizerPlayerControls().slatePlayerId(44187005L).like(true), new DfsLineups.OptimizerPlayerControls().slatePlayerId(44187045L).like(true), new DfsLineups.OptimizerPlayerControls().slatePlayerId(44187052L).like(true))));

        // Print slot-by-slot lineups verifying FLEX eligibility
        DfsLineups.PortfolioModel p = likedRes.portfolio();
        java.util.Map<Long, DfsLineups.SlatePlayerModel> poolById = new java.util.HashMap<>();
        for (DfsLineups.SlatePlayerModel pl : likedRes.playerPool()) poolById.put(pl.slatePlayerId(), pl);
        double meanSal = p.meanSalary() != null ? p.meanSalary() : 0.0;
        System.out.println(String.format(Locale.US, "Slate %d (%s/%s) | lineups=%d unique=%d mean_pts=%.2f mean_sal=%.2f", likedRes.slate().id(), likedRes.slate().league(), likedRes.slate().operator(), p.lineupCount(), p.uniquePlayers(), p.meanLineupPoints(), meanSal));
        for (int i = 0; i < Math.min(5, likedRes.lineups().size()); i++) {
            DfsLineups.BuiltLineupModel l = likedRes.lineups().get(i);
            System.out.println(String.format(Locale.US, "Lineup #%d | salary=%d pts=%.2f stack=%s", l.rank(), l.salary(), l.projectedPoints(), l.stack().summary()));
            List<String> seatParts = new ArrayList<>();
            for (DfsLineups.LineupSeatRef s : l.seats()) {
                DfsLineups.SlatePlayerModel pl = poolById.get(s.slatePlayerId());
                String sName = (pl != null && pl.name() != null) ? pl.name() : "";
                String sTeam = (pl != null && pl.team() != null) ? pl.team() : "";
                String sPos = (pl != null && pl.basePosition() != null) ? pl.basePosition() : "";
                seatParts.add(s.slot() + ":" + sName + "(" + sTeam + "," + sPos + ")");
            }
            System.out.println("  Seats: " + String.join(" ", seatParts));
        }

    }
}
