// Build NFL Showdown CPT/FLEX lineups with salary leave and seat controls — DFS
// Generated from schema/api/examples/dfs-optimizer-showdown-captain.yml — do not edit.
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

	// Optimize 5 PIT @ CIN Showdown Captain lineups
	showdownRes, err := client.DFS.Slates.OptimizerLineups(ctx, 1179681, &statapi.OptimizerLineupsRequest{Mode: statapi.String("fast"), Strategy: statapi.String("none"), LineupCount: statapi.Int(5), LineupMinSalary: statapi.Int(46500), LineupAllowDefenseVsOffense: statapi.Bool(true), DiversityWeight: statapi.Float64(0.35), MinUniquePlayers: statapi.Int(2), MaxPlayerExposurePct: statapi.Float64(80.0), Players: []statapi.OptimizerPlayerControls{statapi.OptimizerPlayerControls{SlatePlayerID: statapi.Int64(44296671), Lock: statapi.Bool(true)}, statapi.OptimizerPlayerControls{SlatePlayerID: statapi.Int64(44296708), Exclude: statapi.Bool(true)}, statapi.OptimizerPlayerControls{SlatePlayerID: statapi.Int64(44296679), MinExposurePct: statapi.Float64(60.0)}, statapi.OptimizerPlayerControls{SlatePlayerID: statapi.Int64(44296690), MaxExposurePct: statapi.Float64(40.0)}}})
	if err != nil {
		log.Fatal(err)
	}

	// Print Showdown exposures and ranked rosters
	p := showdownRes.Portfolio
	d := p.Diversity
	poolByID := make(map[int64]statapi.SlatePlayerModel, len(showdownRes.PlayerPool))
	for _, pl := range showdownRes.PlayerPool {
		poolByID[pl.SlatePlayerID] = pl
	}
	fmt.Printf("Slate %d (%s/%s) | source=%s lineups=%d unique=%d mean_pts=%.2f\n", showdownRes.Slate.ID, showdownRes.Slate.League, showdownRes.Slate.Operator, showdownRes.Source.Name, p.LineupCount, p.UniquePlayers, p.MeanLineupPoints)
	fmt.Printf("Diversity pds=%.2f overlap=%.2f max_overlap=%d eff_shannon=%.2f excluded=%d shortfalls=%d\n", d.CompositeDiversityScore, p.MeanPairwiseOverlap, d.MaxPairOverlap, d.EffectivePlayersShannon, showdownRes.Diagnostics.Excluded.ByCaller, len(p.MinExposureShortfalls))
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
	if len(showdownRes.Lineups) < lineupLimit {
		lineupLimit = len(showdownRes.Lineups)
	}
	for _, l := range showdownRes.Lineups[:lineupLimit] {
		fmt.Printf("Lineup #%d | salary=%d pts=%.2f stack=%s\n", l.Rank, l.Salary, l.ProjectedPoints, l.Stack.Summary)
	}

}
