// Reverse-Engineer Winning Lineups & Scout Sharks — DFS
// Generated from schema/api/examples/dfs-winning-lineup-shark-review.yml — do not edit.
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

	// Find a completed marquee contest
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

	// Pull the top-25 contest standings
	standingsReq, err := http.NewRequest("GET", baseURL+"/api/v1/dfs/contests/144526/standings?limit=25", nil)
	if err != nil {
		log.Fatal(err)
	}
	standingsReq.Header.Set("Authorization", "Bearer "+apiKey)
	standingsResp, err := http.DefaultClient.Do(standingsReq)
	if err != nil {
		log.Fatal(err)
	}
	standingsBytes, err := io.ReadAll(standingsResp.Body)
	standingsResp.Body.Close()
	if err != nil {
		log.Fatal(err)
	}
	if standingsResp.StatusCode >= 400 {
		log.Fatalf("standings: HTTP %d: %s", standingsResp.StatusCode, string(standingsBytes))
	}
	_ = standingsBytes
	fmt.Printf("standings: HTTP %d\n", standingsResp.StatusCode)

	// Pull full actual contest ownership
	contestOwnershipReq, err := http.NewRequest("GET", baseURL+"/api/v1/dfs/contests/144526/ownership", nil)
	if err != nil {
		log.Fatal(err)
	}
	contestOwnershipReq.Header.Set("Authorization", "Bearer "+apiKey)
	contestOwnershipResp, err := http.DefaultClient.Do(contestOwnershipReq)
	if err != nil {
		log.Fatal(err)
	}
	contestOwnershipBytes, err := io.ReadAll(contestOwnershipResp.Body)
	contestOwnershipResp.Body.Close()
	if err != nil {
		log.Fatal(err)
	}
	if contestOwnershipResp.StatusCode >= 400 {
		log.Fatalf("contestOwnership: HTTP %d: %s", contestOwnershipResp.StatusCode, string(contestOwnershipBytes))
	}
	_ = contestOwnershipBytes
	fmt.Printf("contestOwnership: HTTP %d\n", contestOwnershipResp.StatusCode)

	// Inspect every lineup entered by the winner
	winnerLineupsReq, err := http.NewRequest("GET", baseURL+"/api/v1/dfs/contests/144526/users/jwussow28/lineups", nil)
	if err != nil {
		log.Fatal(err)
	}
	winnerLineupsReq.Header.Set("Authorization", "Bearer "+apiKey)
	winnerLineupsResp, err := http.DefaultClient.Do(winnerLineupsReq)
	if err != nil {
		log.Fatal(err)
	}
	winnerLineupsBytes, err := io.ReadAll(winnerLineupsResp.Body)
	winnerLineupsResp.Body.Close()
	if err != nil {
		log.Fatal(err)
	}
	if winnerLineupsResp.StatusCode >= 400 {
		log.Fatalf("winnerLineups: HTTP %d: %s", winnerLineupsResp.StatusCode, string(winnerLineupsBytes))
	}
	_ = winnerLineupsBytes
	fmt.Printf("winnerLineups: HTTP %d\n", winnerLineupsResp.StatusCode)

}
