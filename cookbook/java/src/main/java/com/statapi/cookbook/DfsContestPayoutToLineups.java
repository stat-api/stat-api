// Target a Flagship Contest's Payouts & Build Contrarian Lineups — DFS
// Generated from schema/api/examples/dfs-contest-payout-to-lineups.yml — do not edit.
package com.statapi.cookbook;

import java.net.URI;
import java.net.http.*;

public final class DfsContestPayoutToLineups {
    public static void main(String[] args) throws Exception {
        String baseUrl = System.getenv("STAT_API_BASE_URL");
        if (baseUrl == null || baseUrl.isEmpty()) baseUrl = "https://api.stat-api.com";
        baseUrl = baseUrl.replaceAll("/+$", "");
        String apiKey = System.getenv("STAT_API_KEY") != null ? System.getenv("STAT_API_KEY") : "";
        HttpClient http = HttpClient.newHttpClient();

        // Discover the week's marquee NFL contests
        HttpRequest marqueeReq = HttpRequest.newBuilder()
            .uri(URI.create(baseUrl + "/api/v1/dfs/marquee?league=nfl&season=2026&week=1"))
            .header("Authorization", "Bearer " + apiKey)
            .GET()
            .build();
        HttpResponse<String> marqueeResp = http.send(marqueeReq, HttpResponse.BodyHandlers.ofString());
        if (marqueeResp.statusCode() >= 400) throw new RuntimeException("marquee: HTTP " + marqueeResp.statusCode());
        System.out.println("marquee: HTTP " + marqueeResp.statusCode());

        // Inspect the contest's payout curve
        HttpRequest payoutsReq = HttpRequest.newBuilder()
            .uri(URI.create(baseUrl + "/api/v1/dfs/contests/144526/payouts"))
            .header("Authorization", "Bearer " + apiKey)
            .GET()
            .build();
        HttpResponse<String> payoutsResp = http.send(payoutsReq, HttpResponse.BodyHandlers.ofString());
        if (payoutsResp.statusCode() >= 400) throw new RuntimeException("payouts: HTTP " + payoutsResp.statusCode());
        System.out.println("payouts: HTTP " + payoutsResp.statusCode());

        // Pull contest-scoped projections
        HttpRequest contestProjectionsReq = HttpRequest.newBuilder()
            .uri(URI.create(baseUrl + "/api/v1/dfs/contests/144526/projections"))
            .header("Authorization", "Bearer " + apiKey)
            .GET()
            .build();
        HttpResponse<String> contestProjectionsResp = http.send(contestProjectionsReq, HttpResponse.BodyHandlers.ofString());
        if (contestProjectionsResp.statusCode() >= 400) throw new RuntimeException("contestProjections: HTTP " + contestProjectionsResp.statusCode());
        System.out.println("contestProjections: HTTP " + contestProjectionsResp.statusCode());

        // Build 20 contrarian SIM lineups for this contest
        HttpRequest lineupsReq = HttpRequest.newBuilder()
            .uri(URI.create(baseUrl + "/api/v1/dfs/contests/144526/optimizer/lineups"))
            .header("Authorization", "Bearer " + apiKey)
            .header("Content-Type", "application/json")
            .header("Prefer", "wait")
            .POST(HttpRequest.BodyPublishers.ofString("{\"count\":20,\"mode\":\"sim\",\"style\":\"contrarian\",\"diversity\":0.25,\"max_exposure\":50}"))
            .build();
        HttpResponse<String> lineupsResp = http.send(lineupsReq, HttpResponse.BodyHandlers.ofString());
        if (lineupsResp.statusCode() >= 400) throw new RuntimeException("lineups: HTTP " + lineupsResp.statusCode());
        System.out.println("lineups: HTTP " + lineupsResp.statusCode());

    }
}
