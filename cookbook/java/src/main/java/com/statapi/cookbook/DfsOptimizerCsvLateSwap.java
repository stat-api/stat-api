// Late-swap a DraftKings Contest Entries CSV with live actual points — DFS
// Generated from schema/api/examples/dfs-optimizer-csv-late-swap.yml — do not edit.
package com.statapi.cookbook;

import com.statapi.*;
import com.statapi.dfs.*;
import java.util.*;

public final class DfsOptimizerCsvLateSwap {
    public static void main(String[] args) {
        StatApi api = new StatApi(); // reads STAT_API_KEY from the environment

        // Run CSV late swap with live actual points and gain threshold
        DfsLineups.OptimizerLineupsResponse csvSwapRes = api.dfs().slates().optimizerLateSwap(1126128L, new DfsLineups.OptimizerLineupsRequest().mode("fast").entriesCsv("Entry ID,Contest Name,Contest ID,Entry Fee,QB,RB,RB,WR,WR,WR,TE,FLEX,DST\n1001,NFL Classic,55501,$20,44850801,44850924,44850868,44851106,44851102,44851304,44851490,44850860,44851708\n1002,NFL Classic,55501,$20,44850801,44850924,44850868,44851164,44851102,44851304,44851490,44850860,44851708\n").asOf("2025-01-01T00:00:00Z").lockedGameIds(List.of(43545L)).liveActualPoints(Json.parse("{\"44186568\":19.8,\"44186595\":24.4}")).minProjectionGain(0.5));

        // Print swap decisions and patched upload CSV
        DfsLineups.OptimizerPortfolioSummary p = csvSwapRes.portfolio();
        int swappedCnt = p.swappedCount() != null ? p.swappedCount() : 0;
        int heldCnt = p.heldCount() != null ? p.heldCount() : 0;
        double totalGain = p.totalProjectionGain() != null ? p.totalProjectionGain() : 0.0;
        if (Math.abs(totalGain) < 0.005) totalGain = 0.0;
        System.out.println(String.format(Locale.US, "Slate %d | entries=%d swapped=%d held=%d total_gain=%.2f", csvSwapRes.slate().id(), csvSwapRes.lineups().size(), swappedCnt, heldCnt, totalGain));
        for (DfsLineups.OptimizerLineupView l : csvSwapRes.lineups()) {
            String entryId = (l.entryId() != null && !l.entryId().isEmpty()) ? l.entryId() : "entry";
            String action = l.action() != null ? l.action() : "";
            double holdPts = l.holdProjectedPoints() != null ? l.holdProjectedPoints() : l.projectedPoints();
            double gainPts = l.projectionGain() != null ? l.projectionGain() : 0.0;
            if (Math.abs(gainPts) < 0.005) gainPts = 0.0;
            int lockedCnt = l.lockedSlots() != null ? l.lockedSlots().size() : 0;
            System.out.println("Entry " + entryId + " | action=" + action + " salary=" + l.salary() + " hold=" + String.format(Locale.US, "%.2f", holdPts) + " proj=" + String.format(Locale.US, "%.2f", l.projectedPoints()) + " gain=" + String.format(Locale.US, "%.2f", gainPts) + " locked_slots=" + lockedCnt);
        }
        String patchedRaw = csvSwapRes.patchedUploadCsv() != null ? csvSwapRes.patchedUploadCsv() : "";
        List<String> patchedLines = new ArrayList<>();
        for (String raw : patchedRaw.split("\n")) {
            String trimmed = raw.endsWith("\r") ? raw.substring(0, raw.length() - 1) : raw;
            if (!trimmed.isEmpty()) patchedLines.add(trimmed);
        }
        System.out.println("PatchedCSV lines=" + patchedLines.size());
        for (int i = 0; i < Math.min(5, patchedLines.size()); i++) {
            System.out.println(patchedLines.get(i));
        }

    }
}
