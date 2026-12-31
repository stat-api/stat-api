// Apply mutual-exclusion, membership pool, and capped atomic player groups — DFS
// Generated from schema/api/examples/dfs-optimizer-advanced-groups.yml — do not edit.
package com.statapi.cookbook;

import com.statapi.*;
import com.statapi.dfs.*;
import java.util.*;

public final class DfsOptimizerAdvancedGroups {
    public static void main(String[] args) {
        StatApi api = new StatApi(); // reads STAT_API_KEY from the environment

        // Optimize 10 lineups with 3 group idioms and exclusions
        DfsLineups.SimLineupsResponse groupsRes = api.dfs().slates().optimizerLineups(1126128L, new DfsLineups.OptimizerLineupsRequest().mode("fast").strategy("none").lineupCount(10).minUniquePlayers(2).excludeTeams(List.of("LV")).excludeGames(List.of(43547L)).playerGroups(List.of(new DfsLineups.GroupBlock().slatePlayerIds(List.of(44186556L, 44186564L)).minPlayers(0).maxPlayers(1), new DfsLineups.GroupBlock().slatePlayerIds(List.of(44186570L, 44186568L, 44186574L)).minPlayers(1).maxPlayers(2), new DfsLineups.GroupBlock().slatePlayerIds(List.of(44186595L, 44186568L)).maxExposurePct(40.0))));

        // Print exclusion count and realized group exposures
        DfsLineups.PortfolioModel p = groupsRes.portfolio();
        DfsLineups.PortfolioDiversityMetrics d = p.diversity();
        java.util.Map<Long, DfsLineups.SlatePlayerModel> poolById = new java.util.HashMap<>();
        for (DfsLineups.SlatePlayerModel pl : groupsRes.playerPool()) poolById.put(pl.slatePlayerId(), pl);
        int excl = groupsRes.diagnostics().excluded().byCaller() != null ? groupsRes.diagnostics().excluded().byCaller() : 0;
        int shortfalls = p.minExposureShortfalls() != null ? p.minExposureShortfalls().size() : 0;
        System.out.println(String.format(Locale.US, "Slate %d (%s/%s) | source=%s lineups=%d unique=%d mean_pts=%.2f", groupsRes.slate().id(), groupsRes.slate().league(), groupsRes.slate().operator(), groupsRes.source().name(), p.lineupCount(), p.uniquePlayers(), p.meanLineupPoints()));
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
        for (int i = 0; i < Math.min(3, groupsRes.lineups().size()); i++) {
            DfsLineups.BuiltLineupModel l = groupsRes.lineups().get(i);
            System.out.println(String.format(Locale.US, "Lineup #%d | salary=%d pts=%.2f stack=%s", l.rank(), l.salary(), l.projectedPoints(), l.stack().summary()));
        }

    }
}
