// Build a Pre-Lock Ownership Leverage Board — DFS
// Generated from schema/api/examples/dfs-ownership-leverage-board.yml — do not edit.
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

	// Find the NFL Sunday Main slate
	slatesReq, err := http.NewRequest("GET", baseURL+"/api/v1/dfs/slates?date=2026-09-13&league=nfl&operator=draftkings", nil)
	if err != nil {
		log.Fatal(err)
	}
	slatesReq.Header.Set("Authorization", "Bearer "+apiKey)
	slatesResp, err := http.DefaultClient.Do(slatesReq)
	if err != nil {
		log.Fatal(err)
	}
	slatesBytes, err := io.ReadAll(slatesResp.Body)
	slatesResp.Body.Close()
	if err != nil {
		log.Fatal(err)
	}
	if slatesResp.StatusCode >= 400 {
		log.Fatalf("slates: HTTP %d: %s", slatesResp.StatusCode, string(slatesBytes))
	}
	_ = slatesBytes
	fmt.Printf("slates: HTTP %d\n", slatesResp.StatusCode)

	// Pull slate player projections
	projectionsReq, err := http.NewRequest("GET", baseURL+"/api/v1/dfs/slates/96108/projections", nil)
	if err != nil {
		log.Fatal(err)
	}
	projectionsReq.Header.Set("Authorization", "Bearer "+apiKey)
	projectionsResp, err := http.DefaultClient.Do(projectionsReq)
	if err != nil {
		log.Fatal(err)
	}
	projectionsBytes, err := io.ReadAll(projectionsResp.Body)
	projectionsResp.Body.Close()
	if err != nil {
		log.Fatal(err)
	}
	if projectionsResp.StatusCode >= 400 {
		log.Fatalf("projections: HTTP %d: %s", projectionsResp.StatusCode, string(projectionsBytes))
	}
	_ = projectionsBytes
	fmt.Printf("projections: HTTP %d\n", projectionsResp.StatusCode)

	// Pull pre-lock projected ownership
	ownershipReq, err := http.NewRequest("GET", baseURL+"/api/v1/dfs/slates/96108/ownership", nil)
	if err != nil {
		log.Fatal(err)
	}
	ownershipReq.Header.Set("Authorization", "Bearer "+apiKey)
	ownershipResp, err := http.DefaultClient.Do(ownershipReq)
	if err != nil {
		log.Fatal(err)
	}
	ownershipBytes, err := io.ReadAll(ownershipResp.Body)
	ownershipResp.Body.Close()
	if err != nil {
		log.Fatal(err)
	}
	if ownershipResp.StatusCode >= 400 {
		log.Fatalf("ownership: HTTP %d: %s", ownershipResp.StatusCode, string(ownershipBytes))
	}
	_ = ownershipBytes
	fmt.Printf("ownership: HTTP %d\n", ownershipResp.StatusCode)

}
