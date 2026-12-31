// Reverse-Engineer Winning Lineups & Scout Sharks — DFS
// Generated from schema/api/examples/dfs-winning-lineup-shark-review.yml — do not edit.
package com.statapi.cookbook;

import java.net.URI;
import java.net.http.*;

public final class DfsWinningLineupSharkReview {
    public static void main(String[] args) throws Exception {
        String baseUrl = System.getenv("STAT_API_BASE_URL");
        if (baseUrl == null || baseUrl.isEmpty()) baseUrl = "https://api.stat-api.com";
        baseUrl = baseUrl.replaceAll("/+$", "");
        String apiKey = System.getenv("STAT_API_KEY") != null ? System.getenv("STAT_API_KEY") : "";
        HttpClient http = HttpClient.newHttpClient();

        // Find a completed marquee contest
        HttpRequest marqueeReq = HttpRequest.newBuilder()
            .uri(URI.create(baseUrl + "/api/v1/dfs/marquee?league=nfl&season=2026&week=1"))
            .header("Authorization", "Bearer " + apiKey)
            .GET()
            .build();
        HttpResponse<String> marqueeResp = http.send(marqueeReq, HttpResponse.BodyHandlers.ofString());
        if (marqueeResp.statusCode() >= 400) throw new RuntimeException("marquee: HTTP " + marqueeResp.statusCode());
        System.out.println("marquee: HTTP " + marqueeResp.statusCode());

        // Pull the top-25 contest standings
        HttpRequest standingsReq = HttpRequest.newBuilder()
            .uri(URI.create(baseUrl + "/api/v1/dfs/contests/144526/standings?limit=25"))
            .header("Authorization", "Bearer " + apiKey)
            .GET()
            .build();
        HttpResponse<String> standingsResp = http.send(standingsReq, HttpResponse.BodyHandlers.ofString());
        if (standingsResp.statusCode() >= 400) throw new RuntimeException("standings: HTTP " + standingsResp.statusCode());
        System.out.println("standings: HTTP " + standingsResp.statusCode());

        // Pull full actual contest ownership
        HttpRequest contestOwnershipReq = HttpRequest.newBuilder()
            .uri(URI.create(baseUrl + "/api/v1/dfs/contests/144526/ownership"))
            .header("Authorization", "Bearer " + apiKey)
            .GET()
            .build();
        HttpResponse<String> contestOwnershipResp = http.send(contestOwnershipReq, HttpResponse.BodyHandlers.ofString());
        if (contestOwnershipResp.statusCode() >= 400) throw new RuntimeException("contestOwnership: HTTP " + contestOwnershipResp.statusCode());
        System.out.println("contestOwnership: HTTP " + contestOwnershipResp.statusCode());

        // Inspect every lineup entered by the winner
        HttpRequest winnerLineupsReq = HttpRequest.newBuilder()
            .uri(URI.create(baseUrl + "/api/v1/dfs/contests/144526/users/jwussow28/lineups"))
            .header("Authorization", "Bearer " + apiKey)
            .GET()
            .build();
        HttpResponse<String> winnerLineupsResp = http.send(winnerLineupsReq, HttpResponse.BodyHandlers.ofString());
        if (winnerLineupsResp.statusCode() >= 400) throw new RuntimeException("winnerLineups: HTTP " + winnerLineupsResp.statusCode());
        System.out.println("winnerLineups: HTTP " + winnerLineupsResp.statusCode());

    }
}
