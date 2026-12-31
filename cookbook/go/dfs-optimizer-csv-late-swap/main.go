// Late-swap a DraftKings Contest Entries CSV with live actual points — DFS
// Generated from schema/api/examples/dfs-optimizer-csv-late-swap.yml — do not edit.
package main

import (
	"context"
	"fmt"
	statapi "github.com/stat-api/stat-api/go"
	"log"
	"math"
	"strings"
)

func main() {
	client, err := statapi.New()
	if err != nil {
		log.Fatal(err)
	}
	ctx := context.Background()

	// Run CSV late swap with live actual points and gain threshold
	csvSwapRes, err := client.DFS.Slates.OptimizerLateSwap(ctx, 1126128, &statapi.OptimizerLineupsRequest{Mode: statapi.String("fast"), EntriesCSV: statapi.String("Entry ID,Contest Name,Contest ID,Entry Fee,QB,RB,RB,WR,WR,WR,TE,FLEX,DST\n1001,NFL Classic,55501,$20,44850801,44850924,44850868,44851106,44851102,44851304,44851490,44850860,44851708\n1002,NFL Classic,55501,$20,44850801,44850924,44850868,44851164,44851102,44851304,44851490,44850860,44851708\n"), AsOf: statapi.String("2025-01-01T00:00:00Z"), LockedGameIDs: []int64{43545}, LiveActualPoints: map[string]any{"44186568": 19.8, "44186595": 24.4}, MinProjectionGain: statapi.Float64(0.5)})
	if err != nil {
		log.Fatal(err)
	}

	// Print swap decisions and patched upload CSV
	nz := func(v float64) float64 { if math.Abs(v) < 0.005 { return 0 }; return v }
	swappedCnt, heldCnt := 0, 0
	if csvSwapRes.Portfolio.SwappedCount != nil { swappedCnt = *csvSwapRes.Portfolio.SwappedCount }
	if csvSwapRes.Portfolio.HeldCount != nil { heldCnt = *csvSwapRes.Portfolio.HeldCount }
	totalGain := 0.0
	if csvSwapRes.Portfolio.TotalProjectionGain != nil { totalGain = nz(*csvSwapRes.Portfolio.TotalProjectionGain) }
	fmt.Printf("Slate %d | entries=%d swapped=%d held=%d total_gain=%.2f\n", csvSwapRes.Slate.ID, len(csvSwapRes.Lineups), swappedCnt, heldCnt, totalGain)
	for _, l := range csvSwapRes.Lineups {
		entryID := "entry"
		if l.EntryID != nil && *l.EntryID != "" { entryID = *l.EntryID }
		action := ""
		if l.Action != nil { action = *l.Action }
		holdPts := l.ProjectedPoints
		if l.HoldProjectedPoints != nil { holdPts = *l.HoldProjectedPoints }
		gainPts := 0.0
		if l.ProjectionGain != nil { gainPts = nz(*l.ProjectionGain) }
		fmt.Printf("Entry %s | action=%s salary=%d hold=%.2f proj=%.2f gain=%.2f locked_slots=%d\n", entryID, action, l.Salary, holdPts, l.ProjectedPoints, gainPts, len(l.LockedSlots))
	}
	patchedRaw := ""
	if csvSwapRes.PatchedUploadCSV != nil { patchedRaw = *csvSwapRes.PatchedUploadCSV }
	var patchedLines []string
	for _, s := range strings.Split(patchedRaw, "\n") {
		t := strings.TrimRight(s, "\r")
		if t != "" {
			patchedLines = append(patchedLines, t)
		}
	}
	fmt.Printf("PatchedCSV lines=%d\n", len(patchedLines))
	csvLimit := 5
	if len(patchedLines) < csvLimit {
		csvLimit = len(patchedLines)
	}
	for _, line := range patchedLines[:csvLimit] {
		fmt.Println(line)
	}

}
