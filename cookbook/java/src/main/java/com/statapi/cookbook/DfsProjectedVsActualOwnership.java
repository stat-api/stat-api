// Audit Projected vs Actual Contest Ownership — DFS
// Generated from schema/api/examples/dfs-projected-vs-actual-ownership.yml — do not edit.
package com.statapi.cookbook;

import java.net.URI;
import java.net.http.*;

public final class DfsProjectedVsActualOwnership {
    public static void main(String[] args) throws Exception {
        String baseUrl = System.getenv("STAT_API_BASE_URL");
        if (baseUrl == null || baseUrl.isEmpty()) baseUrl = "https://api.stat-api.com";
        baseUrl = baseUrl.replaceAll("/+$", "");
        String apiKey = System.getenv("STAT_API_KEY") != null ? System.getenv("STAT_API_KEY") : "";
        HttpClient http = HttpClient.newHttpClient();

        // Pull pre-lock projected ownership for the slate
        HttpRequest projectedOwnReq = HttpRequest.newBuilder()
            .uri(URI.create(baseUrl + "/api/v1/dfs/slates/96108/ownership"))
            .header("Authorization", "Bearer " + apiKey)
            .GET()
            .build();
        HttpResponse<String> projectedOwnResp = http.send(projectedOwnReq, HttpResponse.BodyHandlers.ofString());
        if (projectedOwnResp.statusCode() >= 400) throw new RuntimeException("projectedOwn: HTTP " + projectedOwnResp.statusCode());
        System.out.println("projectedOwn: HTTP " + projectedOwnResp.statusCode());

        // Pull actual post-lock ownership for the flagship contest
        HttpRequest actualOwnReq = HttpRequest.newBuilder()
            .uri(URI.create(baseUrl + "/api/v1/dfs/contests/144526/ownership"))
            .header("Authorization", "Bearer " + apiKey)
            .GET()
            .build();
        HttpResponse<String> actualOwnResp = http.send(actualOwnReq, HttpResponse.BodyHandlers.ofString());
        if (actualOwnResp.statusCode() >= 400) throw new RuntimeException("actualOwn: HTTP " + actualOwnResp.statusCode());
        System.out.println("actualOwn: HTTP " + actualOwnResp.statusCode());

        // Compare flagship GPP vs cash ownership on the slate
        HttpRequest crossContestOwnReq = HttpRequest.newBuilder()
            .uri(URI.create(baseUrl + "/api/v1/dfs/slates/96108/contest-ownership?contest=144526&mode=percentage"))
            .header("Authorization", "Bearer " + apiKey)
            .GET()
            .build();
        HttpResponse<String> crossContestOwnResp = http.send(crossContestOwnReq, HttpResponse.BodyHandlers.ofString());
        if (crossContestOwnResp.statusCode() >= 400) throw new RuntimeException("crossContestOwn: HTTP " + crossContestOwnResp.statusCode());
        System.out.println("crossContestOwn: HTTP " + crossContestOwnResp.statusCode());

    }
}
