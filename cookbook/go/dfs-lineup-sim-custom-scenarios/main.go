// Reweight game scenarios and add custom shootout branches — DFS
// Generated from schema/api/examples/dfs-sim-custom-scenarios.yml — do not edit.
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

	// Run SIM build with weighted & custom game scenarios
	scenarioBuild, err := client.DFS.Slates.SimLineups(ctx, 1126128, &statapi.SimLineupsRequest{ContestType: statapi.String("gpp"), LineupCount: statapi.Int(5), SimGameRuns: statapi.Int(200), SimSeed: statapi.Int64(42), Scenarios: []statapi.GameScenarioInput{statapi.GameScenarioInput{GameID: statapi.Int64(43545), ProbabilitiesPct: map[string]any{"1": 40, "2": 15}, Custom: []statapi.CustomGameScenarioInput{statapi.CustomGameScenarioInput{Label: statapi.String("High-Total Shootout"), ProbabilityPct: statapi.Float64(25.0), Filters: []statapi.ScenarioFilterPredicate{statapi.ScenarioFilterPredicate{Metric: statapi.String("total_points"), Op: statapi.String("gte"), Value: statapi.Float64(52.5)}}}}}}}, &statapi.SimRequestOptions{Wait: true})
	if err != nil {
		log.Fatal(err)
	}

	// Print scenario-weighted portfolio EV, ROI%, and top lineups
	p := scenarioBuild.Portfolio
	fmt.Printf("Slate %d | contest %d | lineups=%d ev=%.2f roi_pct=%.2f diversity=%.2f\n", scenarioBuild.Slate.ID, scenarioBuild.Contest.ContestID, p.LineupCount, p.Payout.EVDollars, p.Payout.ROIPct, p.Diversity.CompositeDiversityScore)
	limit := 5
	if len(scenarioBuild.Lineups) < limit {
		limit = len(scenarioBuild.Lineups)
	}
	for _, l := range scenarioBuild.Lineups[:limit] {
		fmt.Printf("SimLineup #%d | salary=%d proj=%.2f ev=%.2f roi_pct=%.2f win_pct=%.2f\n", l.Rank, l.Salary, l.ProjectedPoints, l.Payout.EVDollars, l.Payout.ROIPct, l.Payout.WinPct)
	}

}
