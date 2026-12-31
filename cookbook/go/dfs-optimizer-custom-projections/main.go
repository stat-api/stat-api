// Bring your own player projections and exposure overrides — DFS
// Generated from schema/api/examples/dfs-optimizer-custom-projections.yml — do not edit.
package main

import (
	"context"
	"fmt"
	statapi "github.com/stat-api/stat-api/go"
	"log"
	"sort"
)

func main() {
	client, err := statapi.New()
	if err != nil {
		log.Fatal(err)
	}
	ctx := context.Background()

	// Optimize 5 lineups from caller-supplied projections
	byopRes, err := client.DFS.Slates.OptimizerLineups(ctx, 1126128, &statapi.OptimizerLineupsRequest{Mode: statapi.String("fast"), Strategy: statapi.String("none"), LineupCount: statapi.Int(5), MinUniquePlayers: statapi.Int(2), Players: []statapi.OptimizerPlayerControls{statapi.OptimizerPlayerControls{SlatePlayerID: statapi.Int64(44186567), ProjectedPoints: statapi.Float64(25.0), MaxExposurePct: statapi.Float64(70.0)}, statapi.OptimizerPlayerControls{SlatePlayerID: statapi.Int64(44186595), ProjectedPoints: statapi.Float64(22.0), MinExposurePct: statapi.Float64(30.0)}, statapi.OptimizerPlayerControls{SlatePlayerID: statapi.Int64(44186556), ProjectedPoints: statapi.Float64(24.5), MaxExposurePct: statapi.Float64(60.0)}, statapi.OptimizerPlayerControls{SlatePlayerID: statapi.Int64(44186645), ProjectedPoints: statapi.Float64(19.5)}, statapi.OptimizerPlayerControls{SlatePlayerID: statapi.Int64(44186564), ProjectedPoints: statapi.Float64(20.5)}, statapi.OptimizerPlayerControls{SlatePlayerID: statapi.Int64(44186562), ProjectedPoints: statapi.Float64(21.0)}, statapi.OptimizerPlayerControls{SlatePlayerID: statapi.Int64(44186596), ProjectedPoints: statapi.Float64(16.0)}, statapi.OptimizerPlayerControls{SlatePlayerID: statapi.Int64(44186554), ProjectedPoints: statapi.Float64(24.0)}, statapi.OptimizerPlayerControls{SlatePlayerID: statapi.Int64(44186570), ProjectedPoints: statapi.Float64(23.5), MinExposurePct: statapi.Float64(40.0)}, statapi.OptimizerPlayerControls{SlatePlayerID: statapi.Int64(44186568), ProjectedPoints: statapi.Float64(19.0)}, statapi.OptimizerPlayerControls{SlatePlayerID: statapi.Int64(44186574), ProjectedPoints: statapi.Float64(18.5)}, statapi.OptimizerPlayerControls{SlatePlayerID: statapi.Int64(44186641), ProjectedPoints: statapi.Float64(13.5)}, statapi.OptimizerPlayerControls{SlatePlayerID: statapi.Int64(44186789), ProjectedPoints: statapi.Float64(11.5)}, statapi.OptimizerPlayerControls{SlatePlayerID: statapi.Int64(44186860), ProjectedPoints: statapi.Float64(9.0)}, statapi.OptimizerPlayerControls{SlatePlayerID: statapi.Int64(44186666), ProjectedPoints: statapi.Float64(14.0)}, statapi.OptimizerPlayerControls{SlatePlayerID: statapi.Int64(44187005), ProjectedPoints: statapi.Float64(9.5)}, statapi.OptimizerPlayerControls{SlatePlayerID: statapi.Int64(44187045), ProjectedPoints: statapi.Float64(9.0)}, statapi.OptimizerPlayerControls{SlatePlayerID: statapi.Int64(44187052), ProjectedPoints: statapi.Float64(7.5)}}})
	if err != nil {
		log.Fatal(err)
	}

	// Print caller-source portfolio and exposures
	p := byopRes.Portfolio
	d := p.Diversity
	poolByID := make(map[int64]statapi.SlatePlayerModel, len(byopRes.PlayerPool))
	for _, pl := range byopRes.PlayerPool {
		poolByID[pl.SlatePlayerID] = pl
	}
	fmt.Printf("Slate %d (%s/%s) | source=%s lineups=%d unique=%d mean_pts=%.2f\n", byopRes.Slate.ID, byopRes.Slate.League, byopRes.Slate.Operator, byopRes.Source.Name, p.LineupCount, p.UniquePlayers, p.MeanLineupPoints)
	fmt.Printf("Diversity pds=%.2f overlap=%.2f max_overlap=%d eff_shannon=%.2f excluded=%d shortfalls=%d\n", d.CompositeDiversityScore, p.MeanPairwiseOverlap, d.MaxPairOverlap, d.EffectivePlayersShannon, byopRes.Diagnostics.Excluded.ByCaller, len(p.MinExposureShortfalls))
	sortedExps := append([]statapi.PortfolioPlayerExposure(nil), p.Exposures.Players...)
	sort.Slice(sortedExps, func(i, j int) bool {
		if sortedExps[i].Lineups != sortedExps[j].Lineups {
			return sortedExps[i].Lineups > sortedExps[j].Lineups
		}
		return sortedExps[i].SlatePlayerID < sortedExps[j].SlatePlayerID
	})
	expLimit := 8
	if len(sortedExps) < expLimit {
		expLimit = len(sortedExps)
	}
	for _, e := range sortedExps[:expLimit] {
		eName, eTeam := "", ""
		if pl, ok := poolByID[e.SlatePlayerID]; ok {
			if pl.Name != nil { eName = *pl.Name }
			if pl.Team != nil { eTeam = *pl.Team }
		}
		fmt.Printf("Exposure %s (%s) | lineups=%d/%d pct=%.2f%%\n", eName, eTeam, e.Lineups, p.LineupCount, e.ExposurePct)
	}
	lineupLimit := 3
	if len(byopRes.Lineups) < lineupLimit {
		lineupLimit = len(byopRes.Lineups)
	}
	for _, l := range byopRes.Lineups[:lineupLimit] {
		fmt.Printf("Lineup #%d | salary=%d pts=%.2f stack=%s\n", l.Rank, l.Salary, l.ProjectedPoints, l.Stack.Summary)
	}

}
