// Use Game Simulations to Find a Shootout & Stack It — DFS
// Generated from schema/api/examples/dfs-game-sim-to-stacked-lineups.yml — do not edit.
package main

import (
	"encoding/json"
	"fmt"
	"io"
	"log"
	"net/http"
	"os"
	"strings"
)

func main() {
	baseURL := strings.TrimRight(os.Getenv("STAT_API_BASE_URL"), "/")
	if baseURL == "" {
		baseURL = "https://api.stat-api.com"
	}
	apiKey := os.Getenv("STAT_API_KEY")

	// Simulate an NFL game to inspect shootout upside
	gameSimReq, err := http.NewRequest("POST", baseURL+"/api/v1/sim/nfl/run", strings.NewReader(`{"game_id":43418,"n_draws":1000,"include":{"summary":true,"distributions":true,"scorebox":false,"pbp":false}}`))
	if err != nil {
		log.Fatal(err)
	}
	gameSimReq.Header.Set("Authorization", "Bearer "+apiKey)
	gameSimReq.Header.Set("Content-Type", "application/json")
	gameSimResp, err := http.DefaultClient.Do(gameSimReq)
	if err != nil {
		log.Fatal(err)
	}
	gameSimBytes, err := io.ReadAll(gameSimResp.Body)
	gameSimResp.Body.Close()
	if err != nil {
		log.Fatal(err)
	}
	if gameSimResp.StatusCode >= 400 {
		log.Fatalf("gameSim: HTTP %d: %s", gameSimResp.StatusCode, string(gameSimBytes))
	}
	_ = gameSimBytes
	fmt.Printf("gameSim: HTTP %d\n", gameSimResp.StatusCode)

	// Build stacked lineups weighted toward a shootout
	stackedBuildReq, err := http.NewRequest("POST", baseURL+"/api/v1/dfs/slates/96108/optimizer/lineups", strings.NewReader(`{"count":20,"mode":"sim","style":"balanced","diversity":0.25,"max_exposure":50,"stacks":[{"positions":["QB","WR","WR|TE"],"teams":["BUF"],"bring_back":1,"bring_back_positions":["WR","TE"],"min_exposure":40}],"scenarios":[{"game_id":43408,"custom":[{"label":"Shootout (55+ pts)","probability_pct":45,"filters":[{"metric":"total_points","op":"gte","value":55}]}]}]}`))
	if err != nil {
		log.Fatal(err)
	}
	stackedBuildReq.Header.Set("Authorization", "Bearer "+apiKey)
	stackedBuildReq.Header.Set("Content-Type", "application/json")
	stackedBuildReq.Header.Set("Prefer", "wait")
	stackedBuildResp, err := http.DefaultClient.Do(stackedBuildReq)
	if err != nil {
		log.Fatal(err)
	}
	stackedBuildBytes, err := io.ReadAll(stackedBuildResp.Body)
	stackedBuildResp.Body.Close()
	if err != nil {
		log.Fatal(err)
	}
	if stackedBuildResp.StatusCode >= 400 {
		log.Fatalf("stackedBuild: HTTP %d: %s", stackedBuildResp.StatusCode, string(stackedBuildBytes))
	}
	_ = stackedBuildBytes
	fmt.Printf("stackedBuild: HTTP %d\n", stackedBuildResp.StatusCode)

	// Re-pick top 1% ceiling lineups in under 50ms
	var repickedMeta struct {
		Sim struct {
			Versions struct {
				PoolID string `json:"pool_id"`
			} `json:"versions"`
		} `json:"sim"`
	}
	if err := json.Unmarshal(stackedBuildBytes, &repickedMeta); err != nil {
		log.Fatal(err)
	}
	repickedPayload := map[string]any{}
	if err := json.Unmarshal([]byte("{\"count\":10,\"sort_by\":\"top_1_pct\",\"diversity\":0.35,\"max_exposure\":35}"), &repickedPayload); err != nil {
		log.Fatal(err)
	}
	repickedPayload["pool_id"] = repickedMeta.Sim.Versions.PoolID
	repickedJSON, err := json.Marshal(repickedPayload)
	if err != nil {
		log.Fatal(err)
	}
	repickedReq, err := http.NewRequest("POST", baseURL+"/api/v1/dfs/slates/96108/optimizer/lineups", strings.NewReader(string(repickedJSON)))
	if err != nil {
		log.Fatal(err)
	}
	repickedReq.Header.Set("Authorization", "Bearer "+apiKey)
	repickedReq.Header.Set("Content-Type", "application/json")
	repickedReq.Header.Set("Prefer", "wait")
	repickedResp, err := http.DefaultClient.Do(repickedReq)
	if err != nil {
		log.Fatal(err)
	}
	repickedBytes, err := io.ReadAll(repickedResp.Body)
	repickedResp.Body.Close()
	if err != nil {
		log.Fatal(err)
	}
	if repickedResp.StatusCode >= 400 {
		log.Fatalf("repicked: HTTP %d: %s", repickedResp.StatusCode, string(repickedBytes))
	}
	_ = repickedBytes
	fmt.Printf("repicked: HTTP %d\n", repickedResp.StatusCode)

}
