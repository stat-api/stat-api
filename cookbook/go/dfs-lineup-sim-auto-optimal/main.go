// Generate 20 Optimal GPP Lineups (Zero Config) — DFS
// Generated from schema/api/examples/dfs-sim-auto-optimal.yml — do not edit.
package main

import (
	"context"
	"fmt"
	statapi "github.com/stat-api/stat-api/go"
	"log"
)

func main() {
	client, err := statapi.New()
	if err != nil {
		log.Fatal(err)
	}
	ctx := context.Background()

	// Generate 20 optimal GPP lineups
	autoBuild, err := client.DFS.Slates.SimLineups(ctx, 1126128, &statapi.SimLineupsRequest{}, &statapi.SimRequestOptions{Wait: true})
	if err != nil {
		log.Fatal(err)
	}

	// Print portfolio EV, ROI%, and top lineups
	p := autoBuild.Portfolio
	fmt.Printf("Slate %d | contest %d | lineups=%d ev=%.2f roi_pct=%.2f diversity=%.2f\n", autoBuild.Slate.ID, autoBuild.Contest.ContestID, p.LineupCount, p.Payout.EVDollars, p.Payout.ROIPct, p.Diversity.CompositeDiversityScore)
	limit := 5
	if len(autoBuild.Lineups) < limit {
		limit = len(autoBuild.Lineups)
	}
	for _, l := range autoBuild.Lineups[:limit] {
		fmt.Printf("SimLineup #%d | salary=%d proj=%.2f ev=%.2f roi_pct=%.2f win_pct=%.2f\n", l.Rank, l.Salary, l.ProjectedPoints, l.Payout.EVDollars, l.Payout.ROIPct, l.Payout.WinPct)
	}

}
