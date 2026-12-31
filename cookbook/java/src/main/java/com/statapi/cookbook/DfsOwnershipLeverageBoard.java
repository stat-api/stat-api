// Build a Pre-Lock Ownership Leverage Board — DFS
// Generated from schema/api/examples/dfs-ownership-leverage-board.yml — do not edit.
package com.statapi.cookbook;

import java.net.URI;
import java.net.http.*;

public final class DfsOwnershipLeverageBoard {
    public static void main(String[] args) throws Exception {
        String baseUrl = System.getenv("STAT_API_BASE_URL");
        if (baseUrl == null || baseUrl.isEmpty()) baseUrl = "https://api.stat-api.com";
        baseUrl = baseUrl.replaceAll("/+$", "");
        String apiKey = System.getenv("STAT_API_KEY") != null ? System.getenv("STAT_API_KEY") : "";
        HttpClient http = HttpClient.newHttpClient();

        // Find the NFL Sunday Main slate
        HttpRequest slatesReq = HttpRequest.newBuilder()
            .uri(URI.create(baseUrl + "/api/v1/dfs/slates?date=2026-09-13&league=nfl&operator=draftkings"))
            .header("Authorization", "Bearer " + apiKey)
            .GET()
            .build();
        HttpResponse<String> slatesResp = http.send(slatesReq, HttpResponse.BodyHandlers.ofString());
        if (slatesResp.statusCode() >= 400) throw new RuntimeException("slates: HTTP " + slatesResp.statusCode());
        System.out.println("slates: HTTP " + slatesResp.statusCode());

        // Pull slate player projections
        HttpRequest projectionsReq = HttpRequest.newBuilder()
            .uri(URI.create(baseUrl + "/api/v1/dfs/slates/96108/projections"))
            .header("Authorization", "Bearer " + apiKey)
            .GET()
            .build();
        HttpResponse<String> projectionsResp = http.send(projectionsReq, HttpResponse.BodyHandlers.ofString());
        if (projectionsResp.statusCode() >= 400) throw new RuntimeException("projections: HTTP " + projectionsResp.statusCode());
        System.out.println("projections: HTTP " + projectionsResp.statusCode());

        // Pull pre-lock projected ownership
        HttpRequest ownershipReq = HttpRequest.newBuilder()
            .uri(URI.create(baseUrl + "/api/v1/dfs/slates/96108/ownership"))
            .header("Authorization", "Bearer " + apiKey)
            .GET()
            .build();
        HttpResponse<String> ownershipResp = http.send(ownershipReq, HttpResponse.BodyHandlers.ofString());
        if (ownershipResp.statusCode() >= 400) throw new RuntimeException("ownership: HTTP " + ownershipResp.statusCode());
        System.out.println("ownership: HTTP " + ownershipResp.statusCode());

    }
}
