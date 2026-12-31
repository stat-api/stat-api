// Control player exposures, locks, excludes, and diversity weight — DFS
// Generated from schema/api/examples/dfs-optimizer-exposures-locks.yml — do not edit.
package com.statapi.cookbook;

import com.statapi.*;
import com.statapi.dfs.*;
import java.util.*;

public final class DfsOptimizerExposuresLocks {
    public static void main(String[] args) {
        StatApi api = new StatApi(); // reads STAT_API_KEY from the environment

        // Optimize 8 lineups with exposure bounds and locks
        DfsLineups.SimLineupsResponse expRes = api.dfs().slates().optimizerLineups(1126128L, new DfsLineups.OptimizerLineupsRequest().mode("fast").strategy("none").lineupCount(8).diversityWeight(0.35).minUniquePlayers(2).maxPlayerExposurePct(75.0).players(List.of(new DfsLineups.OptimizerPlayerControls().slatePlayerId(44186570L).lock(true), new DfsLineups.OptimizerPlayerControls().slatePlayerId(44186556L).exclude(true), new DfsLineups.OptimizerPlayerControls().slatePlayerId(44186562L).minExposurePct(50.0).maxExposurePct(75.0), new DfsLineups.OptimizerPlayerControls().slatePlayerId(44186564L).maxExposurePct(50.0), new DfsLineups.OptimizerPlayerControls().slatePlayerId(44186645L).maxExposurePct(100.0))));

        // Print portfolio diversity metrics and realized player exposures
        DfsLineups.PortfolioModel p = expRes.portfolio();
        DfsLineups.PortfolioDiversityMetrics d = p.diversity();
        java.util.Map<Long, DfsLineups.SlatePlayerModel> poolById = new java.util.HashMap<>();
        for (DfsLineups.SlatePlayerModel pl : expRes.playerPool()) poolById.put(pl.slatePlayerId(), pl);
        int excl = expRes.diagnostics().excluded().byCaller() != null ? expRes.diagnostics().excluded().byCaller() : 0;
        int shortfalls = p.minExposureShortfalls() != null ? p.minExposureShortfalls().size() : 0;
        System.out.println(String.format(Locale.US, "Slate %d (%s/%s) | source=%s lineups=%d unique=%d mean_pts=%.2f", expRes.slate().id(), expRes.slate().league(), expRes.slate().operator(), expRes.source().name(), p.lineupCount(), p.uniquePlayers(), p.meanLineupPoints()));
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
        for (int i = 0; i < Math.min(3, expRes.lineups().size()); i++) {
            DfsLineups.BuiltLineupModel l = expRes.lineups().get(i);
            System.out.println(String.format(Locale.US, "Lineup #%d | salary=%d pts=%.2f stack=%s", l.rank(), l.salary(), l.projectedPoints(), l.stack().summary()));
        }

    }
}
