// Target a Flagship Contest's Payouts & Build Contrarian Lineups — DFS
// Generated from schema/api/examples/dfs-contest-payout-to-lineups.yml — do not edit.
package main

import (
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

	// Discover the week's marquee NFL contests
	marqueeReq, err := http.NewRequest("GET", baseURL+"/api/v1/dfs/marquee?league=nfl&season=2026&week=1", nil)
	if err != nil {
		log.Fatal(err)
	}
	marqueeReq.Header.Set("Authorization", "Bearer "+apiKey)
	marqueeResp, err := http.DefaultClient.Do(marqueeReq)
	if err != nil {
		log.Fatal(err)
	}
	marqueeBytes, err := io.ReadAll(marqueeResp.Body)
	marqueeResp.Body.Close()
	if err != nil {
		log.Fatal(err)
	}
	if marqueeResp.StatusCode >= 400 {
		log.Fatalf("marquee: HTTP %d: %s", marqueeResp.StatusCode, string(marqueeBytes))
	}
	_ = marqueeBytes
	fmt.Printf("marquee: HTTP %d\n", marqueeResp.StatusCode)

	// Inspect the contest's payout curve
	payoutsReq, err := http.NewRequest("GET", baseURL+"/api/v1/dfs/contests/144526/payouts", nil)
	if err != nil {
		log.Fatal(err)
	}
	payoutsReq.Header.Set("Authorization", "Bearer "+apiKey)
	payoutsResp, err := http.DefaultClient.Do(payoutsReq)
	if err != nil {
		log.Fatal(err)
	}
	payoutsBytes, err := io.ReadAll(payoutsResp.Body)
	payoutsResp.Body.Close()
	if err != nil {
		log.Fatal(err)
	}
	if payoutsResp.StatusCode >= 400 {
		log.Fatalf("payouts: HTTP %d: %s", payoutsResp.StatusCode, string(payoutsBytes))
	}
	_ = payoutsBytes
	fmt.Printf("payouts: HTTP %d\n", payoutsResp.StatusCode)

	// Pull contest-scoped projections
	contestProjectionsReq, err := http.NewRequest("GET", baseURL+"/api/v1/dfs/contests/144526/projections", nil)
	if err != nil {
		log.Fatal(err)
	}
	contestProjectionsReq.Header.Set("Authorization", "Bearer "+apiKey)
	contestProjectionsResp, err := http.DefaultClient.Do(contestProjectionsReq)
	if err != nil {
		log.Fatal(err)
	}
	contestProjectionsBytes, err := io.ReadAll(contestProjectionsResp.Body)
	contestProjectionsResp.Body.Close()
	if err != nil {
		log.Fatal(err)
	}
	if contestProjectionsResp.StatusCode >= 400 {
		log.Fatalf("contestProjections: HTTP %d: %s", contestProjectionsResp.StatusCode, string(contestProjectionsBytes))
	}
	_ = contestProjectionsBytes
	fmt.Printf("contestProjections: HTTP %d\n", contestProjectionsResp.StatusCode)

	// Build 20 contrarian SIM lineups for this contest
	lineupsReq, err := http.NewRequest("POST", baseURL+"/api/v1/dfs/contests/144526/optimizer/lineups", strings.NewReader(`{"count":20,"mode":"sim","style":"contrarian","diversity":0.25,"max_exposure":50}`))
	if err != nil {
		log.Fatal(err)
	}
	lineupsReq.Header.Set("Authorization", "Bearer "+apiKey)
	lineupsReq.Header.Set("Content-Type", "application/json")
	lineupsReq.Header.Set("Prefer", "wait")
	lineupsResp, err := http.DefaultClient.Do(lineupsReq)
	if err != nil {
		log.Fatal(err)
	}
	lineupsBytes, err := io.ReadAll(lineupsResp.Body)
	lineupsResp.Body.Close()
	if err != nil {
		log.Fatal(err)
	}
	if lineupsResp.StatusCode >= 400 {
		log.Fatalf("lineups: HTTP %d: %s", lineupsResp.StatusCode, string(lineupsBytes))
	}
	_ = lineupsBytes
	fmt.Printf("lineups: HTTP %d\n", lineupsResp.StatusCode)

}
