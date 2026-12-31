// Refresh Projections on Late News & Late-Swap Entries CSV — DFS
// Generated from schema/api/examples/dfs-late-news-refresh-swap.yml — do not edit.
package com.statapi.cookbook;

import java.net.URI;
import java.net.http.*;

public final class DfsLateNewsRefreshSwap {
    public static void main(String[] args) throws Exception {
        String baseUrl = System.getenv("STAT_API_BASE_URL");
        if (baseUrl == null || baseUrl.isEmpty()) baseUrl = "https://api.stat-api.com";
        baseUrl = baseUrl.replaceAll("/+$", "");
        String apiKey = System.getenv("STAT_API_KEY") != null ? System.getenv("STAT_API_KEY") : "";
        HttpClient http = HttpClient.newHttpClient();

        // Pull refreshed slate projections after late news
        HttpRequest latestProjectionsReq = HttpRequest.newBuilder()
            .uri(URI.create(baseUrl + "/api/v1/dfs/slates/96108/projections"))
            .header("Authorization", "Bearer " + apiKey)
            .GET()
            .build();
        HttpResponse<String> latestProjectionsResp = http.send(latestProjectionsReq, HttpResponse.BodyHandlers.ofString());
        if (latestProjectionsResp.statusCode() >= 400) throw new RuntimeException("latestProjections: HTTP " + latestProjectionsResp.statusCode());
        System.out.println("latestProjections: HTTP " + latestProjectionsResp.statusCode());

        // Late-swap unlocked slots in your Entries CSV
        HttpRequest swappedReq = HttpRequest.newBuilder()
            .uri(URI.create(baseUrl + "/api/v1/dfs/slates/96108/optimizer/lineups"))
            .header("Authorization", "Bearer " + apiKey)
            .header("Content-Type", "application/json")
            .header("Prefer", "wait")
            .POST(HttpRequest.BodyPublishers.ofString("{\"mode\":\"optimizer\",\"min_points_gain\":0.5,\"entries_csv\":\"Entry ID,Contest Name,Contest ID,Entry Fee,QB,RB,RB,WR,WR,WR,TE,FLEX,DST\\n4401928311,NFL $3.5M Millionaire,193028206,$5,Josh Allen (1214101),Jahmyr Gibbs (1214154),Bijan Robinson (1214160),Ja'Marr Chase (1214201),Nico Collins (1214215),Zay Flowers (1214228),Trey McBride (1214301),Khalil Shakir (1214240),Texans (1214401)\"}"))
            .build();
        HttpResponse<String> swappedResp = http.send(swappedReq, HttpResponse.BodyHandlers.ofString());
        if (swappedResp.statusCode() >= 400) throw new RuntimeException("swapped: HTTP " + swappedResp.statusCode());
        System.out.println("swapped: HTTP " + swappedResp.statusCode());

    }
}
