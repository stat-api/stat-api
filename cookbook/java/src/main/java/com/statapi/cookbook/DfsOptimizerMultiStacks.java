// Enforce targeted multi-team stacks with filtered bring-backs — DFS
// Generated from schema/api/examples/dfs-optimizer-multi-stacks.yml — do not edit.
package com.statapi.cookbook;

import com.statapi.*;
import com.statapi.dfs.*;
import java.util.*;

public final class DfsOptimizerMultiStacks {
    public static void main(String[] args) {
        StatApi api = new StatApi(); // reads STAT_API_KEY from the environment

        // Optimize 5 lineups with primary + secondary team stacks
        DfsLineups.SimLineupsResponse multiStackRes = api.dfs().slates().optimizerLineups(1126128L, new DfsLineups.OptimizerLineupsRequest().mode("fast").strategy("none").lineupCount(5).diversityWeight(0.25).minUniquePlayers(2).lineupAllowDefenseVsOffense(false).lineupStacks(List.of(new DfsLineups.StackBlock().teams(List.of("NO", "SF", "DAL")).positions(List.of("QB", "WR")).bringBackCount(1).bringBackPositions(List.of("WR", "RB")), new DfsLineups.StackBlock().positions(List.of("WR", "TE")))));

        // Print full slot assignments for multi-stacked lineups
        DfsLineups.PortfolioModel p = multiStackRes.portfolio();
        java.util.Map<Long, DfsLineups.SlatePlayerModel> poolById = new java.util.HashMap<>();
        for (DfsLineups.SlatePlayerModel pl : multiStackRes.playerPool()) poolById.put(pl.slatePlayerId(), pl);
        double meanSal = p.meanSalary() != null ? p.meanSalary() : 0.0;
        System.out.println(String.format(Locale.US, "Slate %d (%s/%s) | lineups=%d unique=%d mean_pts=%.2f mean_sal=%.2f", multiStackRes.slate().id(), multiStackRes.slate().league(), multiStackRes.slate().operator(), p.lineupCount(), p.uniquePlayers(), p.meanLineupPoints(), meanSal));
        for (int i = 0; i < Math.min(5, multiStackRes.lineups().size()); i++) {
            DfsLineups.BuiltLineupModel l = multiStackRes.lineups().get(i);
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
