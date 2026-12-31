// Control player exposures, locks, excludes, and diversity weight — DFS
// Generated from schema/api/examples/dfs-optimizer-exposures-locks.yml — do not edit.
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

	// Optimize 8 lineups with exposure bounds and locks
	expRes, err := client.DFS.Slates.OptimizerLineups(ctx, 1126128, &statapi.OptimizerLineupsRequest{Mode: statapi.String("fast"), Strategy: statapi.String("none"), LineupCount: statapi.Int(8), DiversityWeight: statapi.Float64(0.35), MinUniquePlayers: statapi.Int(2), MaxPlayerExposurePct: statapi.Float64(75.0), Players: []statapi.OptimizerPlayerControls{statapi.OptimizerPlayerControls{SlatePlayerID: statapi.Int64(44186570), Lock: statapi.Bool(true)}, statapi.OptimizerPlayerControls{SlatePlayerID: statapi.Int64(44186556), Exclude: statapi.Bool(true)}, statapi.OptimizerPlayerControls{SlatePlayerID: statapi.Int64(44186562), MinExposurePct: statapi.Float64(50.0), MaxExposurePct: statapi.Float64(75.0)}, statapi.OptimizerPlayerControls{SlatePlayerID: statapi.Int64(44186564), MaxExposurePct: statapi.Float64(50.0)}, statapi.OptimizerPlayerControls{SlatePlayerID: statapi.Int64(44186645), MaxExposurePct: statapi.Float64(100.0)}}})
	if err != nil {
		log.Fatal(err)
	}

	// Print portfolio diversity metrics and realized player exposures
	p := expRes.Portfolio
	d := p.Diversity
	poolByID := make(map[int64]statapi.SlatePlayerModel, len(expRes.PlayerPool))
	for _, pl := range expRes.PlayerPool {
		poolByID[pl.SlatePlayerID] = pl
	}
	fmt.Printf("Slate %d (%s/%s) | source=%s lineups=%d unique=%d mean_pts=%.2f\n", expRes.Slate.ID, expRes.Slate.League, expRes.Slate.Operator, expRes.Source.Name, p.LineupCount, p.UniquePlayers, p.MeanLineupPoints)
	fmt.Printf("Diversity pds=%.2f overlap=%.2f max_overlap=%d eff_shannon=%.2f excluded=%d shortfalls=%d\n", d.CompositeDiversityScore, p.MeanPairwiseOverlap, d.MaxPairOverlap, d.EffectivePlayersShannon, expRes.Diagnostics.Excluded.ByCaller, len(p.MinExposureShortfalls))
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
	if len(expRes.Lineups) < lineupLimit {
		lineupLimit = len(expRes.Lineups)
	}
	for _, l := range expRes.Lineups[:lineupLimit] {
		fmt.Printf("Lineup #%d | salary=%d pts=%.2f stack=%s\n", l.Rank, l.Salary, l.ProjectedPoints, l.Stack.Summary)
	}

}
