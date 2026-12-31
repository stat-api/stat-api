// Apply mutual-exclusion, membership pool, and capped atomic player groups — DFS
// Generated from schema/api/examples/dfs-optimizer-advanced-groups.yml — do not edit.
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

	// Optimize 10 lineups with 3 group idioms and exclusions
	groupsRes, err := client.DFS.Slates.OptimizerLineups(ctx, 1126128, &statapi.OptimizerLineupsRequest{Mode: statapi.String("fast"), Strategy: statapi.String("none"), LineupCount: statapi.Int(10), MinUniquePlayers: statapi.Int(2), ExcludeTeams: []string{"LV"}, ExcludeGames: []int64{43547}, PlayerGroups: []statapi.GroupBlock{statapi.GroupBlock{SlatePlayerIDs: []int64{44186556, 44186564}, MinPlayers: statapi.Int(0), MaxPlayers: statapi.Int(1)}, statapi.GroupBlock{SlatePlayerIDs: []int64{44186570, 44186568, 44186574}, MinPlayers: statapi.Int(1), MaxPlayers: statapi.Int(2)}, statapi.GroupBlock{SlatePlayerIDs: []int64{44186595, 44186568}, MaxExposurePct: statapi.Float64(40.0)}}})
	if err != nil {
		log.Fatal(err)
	}

	// Print exclusion count and realized group exposures
	p := groupsRes.Portfolio
	d := p.Diversity
	poolByID := make(map[int64]statapi.SlatePlayerModel, len(groupsRes.PlayerPool))
	for _, pl := range groupsRes.PlayerPool {
		poolByID[pl.SlatePlayerID] = pl
	}
	fmt.Printf("Slate %d (%s/%s) | source=%s lineups=%d unique=%d mean_pts=%.2f\n", groupsRes.Slate.ID, groupsRes.Slate.League, groupsRes.Slate.Operator, groupsRes.Source.Name, p.LineupCount, p.UniquePlayers, p.MeanLineupPoints)
	fmt.Printf("Diversity pds=%.2f overlap=%.2f max_overlap=%d eff_shannon=%.2f excluded=%d shortfalls=%d\n", d.CompositeDiversityScore, p.MeanPairwiseOverlap, d.MaxPairOverlap, d.EffectivePlayersShannon, groupsRes.Diagnostics.Excluded.ByCaller, len(p.MinExposureShortfalls))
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
	if len(groupsRes.Lineups) < lineupLimit {
		lineupLimit = len(groupsRes.Lineups)
	}
	for _, l := range groupsRes.Lineups[:lineupLimit] {
		fmt.Printf("Lineup #%d | salary=%d pts=%.2f stack=%s\n", l.Rank, l.Salary, l.ProjectedPoints, l.Stack.Summary)
	}

}
