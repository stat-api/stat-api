// Generate 20 Optimal GPP Lineups (Zero Config) — DFS
// Generated from schema/api/examples/dfs-sim-auto-optimal.yml — do not edit.
package com.statapi.cookbook;

import com.statapi.*;
import com.statapi.dfs.*;
import java.util.*;

public final class DfsLineupSimAutoOptimal {
    public static void main(String[] args) {
        StatApi api = new StatApi(); // reads STAT_API_KEY from the environment

        // Generate 20 optimal GPP lineups
        DfsLineups.SimLineupsResponse autoBuild = api.dfs().slates().simLineups(1126128L, new DfsLineups.SimLineupsRequest(), new DfsLineups.SimRequestOptions().wait(true));

        // Print portfolio EV, ROI%, and top lineups
        DfsLineups.PortfolioModel p = autoBuild.portfolio();
        System.out.println(String.format(Locale.US, "Slate %d | contest %d | lineups=%d ev=%.2f roi_pct=%.2f diversity=%.2f", autoBuild.slate().id(), autoBuild.contest().contestId(), p.lineupCount(), p.payout().evDollars(), p.payout().roiPct(), p.diversity().compositeDiversityScore()));
        for (int i = 0; i < Math.min(5, autoBuild.lineups().size()); i++) {
            DfsLineups.BuiltLineupModel l = autoBuild.lineups().get(i);
            System.out.println(String.format(Locale.US, "SimLineup #%d | salary=%d proj=%.2f ev=%.2f roi_pct=%.2f win_pct=%.2f", l.rank(), l.salary(), l.projectedPoints(), l.payout().evDollars(), l.payout().roiPct(), l.payout().winPct()));
        }

    }
}
