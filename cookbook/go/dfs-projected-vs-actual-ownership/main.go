// Audit Projected vs Actual Contest Ownership — DFS
// Generated from schema/api/examples/dfs-projected-vs-actual-ownership.yml — do not edit.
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

	// Pull pre-lock projected ownership for the slate
	projectedOwnReq, err := http.NewRequest("GET", baseURL+"/api/v1/dfs/slates/96108/ownership", nil)
	if err != nil {
		log.Fatal(err)
	}
	projectedOwnReq.Header.Set("Authorization", "Bearer "+apiKey)
	projectedOwnResp, err := http.DefaultClient.Do(projectedOwnReq)
	if err != nil {
		log.Fatal(err)
	}
	projectedOwnBytes, err := io.ReadAll(projectedOwnResp.Body)
	projectedOwnResp.Body.Close()
	if err != nil {
		log.Fatal(err)
	}
	if projectedOwnResp.StatusCode >= 400 {
		log.Fatalf("projectedOwn: HTTP %d: %s", projectedOwnResp.StatusCode, string(projectedOwnBytes))
	}
	_ = projectedOwnBytes
	fmt.Printf("projectedOwn: HTTP %d\n", projectedOwnResp.StatusCode)

	// Pull actual post-lock ownership for the flagship contest
	actualOwnReq, err := http.NewRequest("GET", baseURL+"/api/v1/dfs/contests/144526/ownership", nil)
	if err != nil {
		log.Fatal(err)
	}
	actualOwnReq.Header.Set("Authorization", "Bearer "+apiKey)
	actualOwnResp, err := http.DefaultClient.Do(actualOwnReq)
	if err != nil {
		log.Fatal(err)
	}
	actualOwnBytes, err := io.ReadAll(actualOwnResp.Body)
	actualOwnResp.Body.Close()
	if err != nil {
		log.Fatal(err)
	}
	if actualOwnResp.StatusCode >= 400 {
		log.Fatalf("actualOwn: HTTP %d: %s", actualOwnResp.StatusCode, string(actualOwnBytes))
	}
	_ = actualOwnBytes
	fmt.Printf("actualOwn: HTTP %d\n", actualOwnResp.StatusCode)

	// Compare flagship GPP vs cash ownership on the slate
	crossContestOwnReq, err := http.NewRequest("GET", baseURL+"/api/v1/dfs/slates/96108/contest-ownership?contest=144526&mode=percentage", nil)
	if err != nil {
		log.Fatal(err)
	}
	crossContestOwnReq.Header.Set("Authorization", "Bearer "+apiKey)
	crossContestOwnResp, err := http.DefaultClient.Do(crossContestOwnReq)
	if err != nil {
		log.Fatal(err)
	}
	crossContestOwnBytes, err := io.ReadAll(crossContestOwnResp.Body)
	crossContestOwnResp.Body.Close()
	if err != nil {
		log.Fatal(err)
	}
	if crossContestOwnResp.StatusCode >= 400 {
		log.Fatalf("crossContestOwn: HTTP %d: %s", crossContestOwnResp.StatusCode, string(crossContestOwnBytes))
	}
	_ = crossContestOwnBytes
	fmt.Printf("crossContestOwn: HTTP %d\n", crossContestOwnResp.StatusCode)

}
