// Enforce targeted multi-team stacks with filtered bring-backs — DFS
// Generated from schema/api/examples/dfs-optimizer-multi-stacks.yml — do not edit.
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

	// Optimize 5 lineups with primary + secondary team stacks
	multiStackRes, err := client.DFS.Slates.OptimizerLineups(ctx, 1126128, &statapi.OptimizerLineupsRequest{Mode: statapi.String("fast"), Strategy: statapi.String("none"), LineupCount: statapi.Int(5), DiversityWeight: statapi.Float64(0.25), MinUniquePlayers: statapi.Int(2), LineupAllowDefenseVsOffense: statapi.Bool(false), LineupStacks: []statapi.StackBlock{statapi.StackBlock{Teams: []string{"NO", "SF", "DAL"}, Positions: []string{"QB", "WR"}, BringBackCount: statapi.Int(1), BringBackPositions: []string{"WR", "RB"}}, statapi.StackBlock{Positions: []string{"WR", "TE"}}}})
	if err != nil {
		log.Fatal(err)
	}

	// Print full slot assignments for multi-stacked lineups
	p := multiStackRes.Portfolio
	poolByID := make(map[int64]statapi.SlatePlayerModel, len(multiStackRes.PlayerPool))
	for _, pl := range multiStackRes.PlayerPool {
		poolByID[pl.SlatePlayerID] = pl
	}
	meanSal := 0.0
	if p.MeanSalary != nil { meanSal = *p.MeanSalary }
	fmt.Printf("Slate %d (%s/%s) | lineups=%d unique=%d mean_pts=%.2f mean_sal=%.2f\n", multiStackRes.Slate.ID, multiStackRes.Slate.League, multiStackRes.Slate.Operator, p.LineupCount, p.UniquePlayers, p.MeanLineupPoints, meanSal)
	limit := 5
	if len(multiStackRes.Lineups) < limit {
		limit = len(multiStackRes.Lineups)
	}
	for _, l := range multiStackRes.Lineups[:limit] {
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
