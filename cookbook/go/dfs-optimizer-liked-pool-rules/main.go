// Restrict builds to a curated liked-players pool with FLEX and team rules — DFS
// Generated from schema/api/examples/dfs-optimizer-liked-pool-rules.yml — do not edit.
package main

import (
	"context"
	"fmt"
	statapi "github.com/stat-api/stat-api/go"
	"log"
	"strings"
)

func main() {
	client, err := statapi.New()
	if err != nil {
		log.Fatal(err)
	}
	ctx := context.Background()

	// Build 5 lineups from the curated liked/locked pool
	likedRes, err := client.DFS.Slates.OptimizerLineups(ctx, 1126128, &statapi.OptimizerLineupsRequest{Mode: statapi.String("fast"), Strategy: statapi.String("none"), LineupCount: statapi.Int(5), LikedPlayersOnly: statapi.Bool(true), LineupMinSalary: statapi.Int(49000), LineupMaxPlayersPerTeam: statapi.Int(3), LineupFlexPositions: []string{"WR", "TE"}, LineupAllowDefenseVsOffense: statapi.Bool(false), MinUniquePlayers: statapi.Int(2), Players: []statapi.OptimizerPlayerControls{statapi.OptimizerPlayerControls{SlatePlayerID: statapi.Int64(44186595), Lock: statapi.Bool(true)}, statapi.OptimizerPlayerControls{SlatePlayerID: statapi.Int64(44186556), Like: statapi.Bool(true), MaxExposurePct: statapi.Float64(70.0)}, statapi.OptimizerPlayerControls{SlatePlayerID: statapi.Int64(44186567), Like: statapi.Bool(true)}, statapi.OptimizerPlayerControls{SlatePlayerID: statapi.Int64(44186645), Like: statapi.Bool(true)}, statapi.OptimizerPlayerControls{SlatePlayerID: statapi.Int64(44186564), Like: statapi.Bool(true)}, statapi.OptimizerPlayerControls{SlatePlayerID: statapi.Int64(44186562), Like: statapi.Bool(true)}, statapi.OptimizerPlayerControls{SlatePlayerID: statapi.Int64(44186596), Like: statapi.Bool(true)}, statapi.OptimizerPlayerControls{SlatePlayerID: statapi.Int64(44186554), Like: statapi.Bool(true)}, statapi.OptimizerPlayerControls{SlatePlayerID: statapi.Int64(44186570), Like: statapi.Bool(true)}, statapi.OptimizerPlayerControls{SlatePlayerID: statapi.Int64(44186568), Like: statapi.Bool(true)}, statapi.OptimizerPlayerControls{SlatePlayerID: statapi.Int64(44186574), Like: statapi.Bool(true)}, statapi.OptimizerPlayerControls{SlatePlayerID: statapi.Int64(44186641), Like: statapi.Bool(true)}, statapi.OptimizerPlayerControls{SlatePlayerID: statapi.Int64(44186789), Like: statapi.Bool(true)}, statapi.OptimizerPlayerControls{SlatePlayerID: statapi.Int64(44186860), Like: statapi.Bool(true)}, statapi.OptimizerPlayerControls{SlatePlayerID: statapi.Int64(44186666), Like: statapi.Bool(true)}, statapi.OptimizerPlayerControls{SlatePlayerID: statapi.Int64(44187005), Like: statapi.Bool(true)}, statapi.OptimizerPlayerControls{SlatePlayerID: statapi.Int64(44187045), Like: statapi.Bool(true)}, statapi.OptimizerPlayerControls{SlatePlayerID: statapi.Int64(44187052), Like: statapi.Bool(true)}}})
	if err != nil {
		log.Fatal(err)
	}

	// Print slot-by-slot lineups verifying FLEX eligibility
	p := likedRes.Portfolio
	poolByID := make(map[int64]statapi.SlatePlayerModel, len(likedRes.PlayerPool))
	for _, pl := range likedRes.PlayerPool {
		poolByID[pl.SlatePlayerID] = pl
	}
	meanSal := 0.0
	if p.MeanSalary != nil { meanSal = *p.MeanSalary }
	fmt.Printf("Slate %d (%s/%s) | lineups=%d unique=%d mean_pts=%.2f mean_sal=%.2f\n", likedRes.Slate.ID, likedRes.Slate.League, likedRes.Slate.Operator, p.LineupCount, p.UniquePlayers, p.MeanLineupPoints, meanSal)
	limit := 5
	if len(likedRes.Lineups) < limit {
		limit = len(likedRes.Lineups)
	}
	for _, l := range likedRes.Lineups[:limit] {
		fmt.Printf("Lineup #%d | salary=%d pts=%.2f stack=%s\n", l.Rank, l.Salary, l.ProjectedPoints, l.Stack.Summary)
		var seatParts []string
		for _, s := range l.Seats {
			sName, sTeam, sPos := "", "", ""
			if pl, ok := poolByID[s.SlatePlayerID]; ok {
				if pl.Name != nil { sName = *pl.Name }
				if pl.Team != nil { sTeam = *pl.Team }
				sPos = pl.BasePosition
			}
			seatParts = append(seatParts, fmt.Sprintf("%s:%s(%s,%s)", s.Slot, sName, sTeam, sPos))
		}
		fmt.Printf("  Seats: %s\n", strings.Join(seatParts, " "))
	}

}
