// Refresh Projections on Late News & Late-Swap Entries CSV — DFS
// Generated from schema/api/examples/dfs-late-news-refresh-swap.yml — do not edit.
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

	// Pull refreshed slate projections after late news
	latestProjectionsReq, err := http.NewRequest("GET", baseURL+"/api/v1/dfs/slates/96108/projections", nil)
	if err != nil {
		log.Fatal(err)
	}
	latestProjectionsReq.Header.Set("Authorization", "Bearer "+apiKey)
	latestProjectionsResp, err := http.DefaultClient.Do(latestProjectionsReq)
	if err != nil {
		log.Fatal(err)
	}
	latestProjectionsBytes, err := io.ReadAll(latestProjectionsResp.Body)
	latestProjectionsResp.Body.Close()
	if err != nil {
		log.Fatal(err)
	}
	if latestProjectionsResp.StatusCode >= 400 {
		log.Fatalf("latestProjections: HTTP %d: %s", latestProjectionsResp.StatusCode, string(latestProjectionsBytes))
	}
	_ = latestProjectionsBytes
	fmt.Printf("latestProjections: HTTP %d\n", latestProjectionsResp.StatusCode)

	// Late-swap unlocked slots in your Entries CSV
	swappedReq, err := http.NewRequest("POST", baseURL+"/api/v1/dfs/slates/96108/optimizer/lineups", strings.NewReader(`{"mode":"optimizer","min_points_gain":0.5,"entries_csv":"Entry ID,Contest Name,Contest ID,Entry Fee,QB,RB,RB,WR,WR,WR,TE,FLEX,DST\n4401928311,NFL $3.5M Millionaire,193028206,$5,Josh Allen (1214101),Jahmyr Gibbs (1214154),Bijan Robinson (1214160),Ja'Marr Chase (1214201),Nico Collins (1214215),Zay Flowers (1214228),Trey McBride (1214301),Khalil Shakir (1214240),Texans (1214401)"}`))
	if err != nil {
		log.Fatal(err)
	}
	swappedReq.Header.Set("Authorization", "Bearer "+apiKey)
	swappedReq.Header.Set("Content-Type", "application/json")
	swappedReq.Header.Set("Prefer", "wait")
	swappedResp, err := http.DefaultClient.Do(swappedReq)
	if err != nil {
		log.Fatal(err)
	}
	swappedBytes, err := io.ReadAll(swappedResp.Body)
	swappedResp.Body.Close()
	if err != nil {
		log.Fatal(err)
	}
	if swappedResp.StatusCode >= 400 {
		log.Fatalf("swapped: HTTP %d: %s", swappedResp.StatusCode, string(swappedBytes))
	}
	_ = swappedBytes
	fmt.Printf("swapped: HTTP %d\n", swappedResp.StatusCode)

}
