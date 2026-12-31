// Bring your own player projections and exposure overrides — DFS
// Generated from schema/api/examples/dfs-optimizer-custom-projections.yml — do not edit.
package com.statapi.cookbook;

import com.statapi.*;
import com.statapi.dfs.*;
import java.util.*;

public final class DfsOptimizerCustomProjections {
    public static void main(String[] args) {
        StatApi api = new StatApi(); // reads STAT_API_KEY from the environment

        // Optimize 5 lineups from caller-supplied projections
        DfsLineups.SimLineupsResponse byopRes = api.dfs().slates().optimizerLineups(1126128L, new DfsLineups.OptimizerLineupsRequest().mode("fast").strategy("none").lineupCount(5).minUniquePlayers(2).players(List.of(new DfsLineups.OptimizerPlayerControls().slatePlayerId(44186567L).projectedPoints(25.0).maxExposurePct(70.0), new DfsLineups.OptimizerPlayerControls().slatePlayerId(44186595L).projectedPoints(22.0).minExposurePct(30.0), new DfsLineups.OptimizerPlayerControls().slatePlayerId(44186556L).projectedPoints(24.5).maxExposurePct(60.0), new DfsLineups.OptimizerPlayerControls().slatePlayerId(44186645L).projectedPoints(19.5), new DfsLineups.OptimizerPlayerControls().slatePlayerId(44186564L).projectedPoints(20.5), new DfsLineups.OptimizerPlayerControls().slatePlayerId(44186562L).projectedPoints(21.0), new DfsLineups.OptimizerPlayerControls().slatePlayerId(44186596L).projectedPoints(16.0), new DfsLineups.OptimizerPlayerControls().slatePlayerId(44186554L).projectedPoints(24.0), new DfsLineups.OptimizerPlayerControls().slatePlayerId(44186570L).projectedPoints(23.5).minExposurePct(40.0), new DfsLineups.OptimizerPlayerControls().slatePlayerId(44186568L).projectedPoints(19.0), new DfsLineups.OptimizerPlayerControls().slatePlayerId(44186574L).projectedPoints(18.5), new DfsLineups.OptimizerPlayerControls().slatePlayerId(44186641L).projectedPoints(13.5), new DfsLineups.OptimizerPlayerControls().slatePlayerId(44186789L).projectedPoints(11.5), new DfsLineups.OptimizerPlayerControls().slatePlayerId(44186860L).projectedPoints(9.0), new DfsLineups.OptimizerPlayerControls().slatePlayerId(44186666L).projectedPoints(14.0), new DfsLineups.OptimizerPlayerControls().slatePlayerId(44187005L).projectedPoints(9.5), new DfsLineups.OptimizerPlayerControls().slatePlayerId(44187045L).projectedPoints(9.0), new DfsLineups.OptimizerPlayerControls().slatePlayerId(44187052L).projectedPoints(7.5))));

        // Print caller-source portfolio and exposures
        DfsLineups.PortfolioModel p = byopRes.portfolio();
        DfsLineups.PortfolioDiversityMetrics d = p.diversity();
        java.util.Map<Long, DfsLineups.SlatePlayerModel> poolById = new java.util.HashMap<>();
        for (DfsLineups.SlatePlayerModel pl : byopRes.playerPool()) poolById.put(pl.slatePlayerId(), pl);
        int excl = byopRes.diagnostics().excluded().byCaller() != null ? byopRes.diagnostics().excluded().byCaller() : 0;
        int shortfalls = p.minExposureShortfalls() != null ? p.minExposureShortfalls().size() : 0;
        System.out.println(String.format(Locale.US, "Slate %d (%s/%s) | source=%s lineups=%d unique=%d mean_pts=%.2f", byopRes.slate().id(), byopRes.slate().league(), byopRes.slate().operator(), byopRes.source().name(), p.lineupCount(), p.uniquePlayers(), p.meanLineupPoints()));
        System.out.println(String.format(Locale.US, "Diversity pds=%.2f overlap=%.2f max_overlap=%d eff_shannon=%.2f excluded=%d shortfalls=%d", d.compositeDiversityScore(), p.meanPairwiseOverlap(), d.maxPairOverlap(), d.effectivePlayersShannon(), excl, shortfalls));
        List<DfsLineups.PortfolioPlayerExposure> sortedExps = new ArrayList<>(p.exposures().players());
        sortedExps.sort((a, b) -> { int cmp = Integer.compare(b.lineups(), a.lineups()); return cmp != 0 ? cmp : Long.compare(a.slatePlayerId(), b.slatePlayerId()); });
        for (int i = 0; i < Math.min(8, sortedExps.size()); i++) {
            DfsLineups.PortfolioPlayerExposure e = sortedExps.get(i);
            DfsLineups.SlatePlayerModel pl = poolById.get(e.slatePlayerId());
            String eName = (pl != null && pl.name() != null) ? pl.name() : "";
            String eTeam = (pl != null && pl.team() != null) ? pl.team() : "";
            System.out.println(String.format(Locale.US, "Exposure %s (%s) | lineups=%d/%d pct=%.2f%%", eName, eTeam, e.lineups(), p.lineupCount(), e.exposurePct()));
        }
        for (int i = 0; i < Math.min(3, byopRes.lineups().size()); i++) {
            DfsLineups.BuiltLineupModel l = byopRes.lineups().get(i);
            System.out.println(String.format(Locale.US, "Lineup #%d | salary=%d pts=%.2f stack=%s", l.rank(), l.salary(), l.projectedPoints(), l.stack().summary()));
        }

    }
}
