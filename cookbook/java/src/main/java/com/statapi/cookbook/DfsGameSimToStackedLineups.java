// Use Game Simulations to Find a Shootout & Stack It — DFS
// Generated from schema/api/examples/dfs-game-sim-to-stacked-lineups.yml — do not edit.
package com.statapi.cookbook;

import java.net.URI;
import java.net.http.*;
import java.util.regex.*;

public final class DfsGameSimToStackedLineups {
    public static void main(String[] args) throws Exception {
        String baseUrl = System.getenv("STAT_API_BASE_URL");
        if (baseUrl == null || baseUrl.isEmpty()) baseUrl = "https://api.stat-api.com";
        baseUrl = baseUrl.replaceAll("/+$", "");
        String apiKey = System.getenv("STAT_API_KEY") != null ? System.getenv("STAT_API_KEY") : "";
        HttpClient http = HttpClient.newHttpClient();

        // Simulate an NFL game to inspect shootout upside
        HttpRequest gameSimReq = HttpRequest.newBuilder()
            .uri(URI.create(baseUrl + "/api/v1/sim/nfl/run"))
            .header("Authorization", "Bearer " + apiKey)
            .header("Content-Type", "application/json")
            .POST(HttpRequest.BodyPublishers.ofString("{\"game_id\":43418,\"n_draws\":1000,\"include\":{\"summary\":true,\"distributions\":true,\"scorebox\":false,\"pbp\":false}}"))
            .build();
        HttpResponse<String> gameSimResp = http.send(gameSimReq, HttpResponse.BodyHandlers.ofString());
        if (gameSimResp.statusCode() >= 400) throw new RuntimeException("gameSim: HTTP " + gameSimResp.statusCode());
        System.out.println("gameSim: HTTP " + gameSimResp.statusCode());

        // Build stacked lineups weighted toward a shootout
        HttpRequest stackedBuildReq = HttpRequest.newBuilder()
            .uri(URI.create(baseUrl + "/api/v1/dfs/slates/96108/optimizer/lineups"))
            .header("Authorization", "Bearer " + apiKey)
            .header("Content-Type", "application/json")
            .header("Prefer", "wait")
            .POST(HttpRequest.BodyPublishers.ofString("{\"count\":20,\"mode\":\"sim\",\"style\":\"balanced\",\"diversity\":0.25,\"max_exposure\":50,\"stacks\":[{\"positions\":[\"QB\",\"WR\",\"WR|TE\"],\"teams\":[\"BUF\"],\"bring_back\":1,\"bring_back_positions\":[\"WR\",\"TE\"],\"min_exposure\":40}],\"scenarios\":[{\"game_id\":43408,\"custom\":[{\"label\":\"Shootout (55+ pts)\",\"probability_pct\":45,\"filters\":[{\"metric\":\"total_points\",\"op\":\"gte\",\"value\":55}]}]}]}"))
            .build();
        HttpResponse<String> stackedBuildResp = http.send(stackedBuildReq, HttpResponse.BodyHandlers.ofString());
        if (stackedBuildResp.statusCode() >= 400) throw new RuntimeException("stackedBuild: HTTP " + stackedBuildResp.statusCode());
        System.out.println("stackedBuild: HTTP " + stackedBuildResp.statusCode());

        // Re-pick top 1% ceiling lineups in under 50ms
        Matcher repickedPoolMatch = Pattern.compile("\"pool_id\"\\s*:\\s*\"([^\"]+)\"").matcher(stackedBuildResp.body());
        if (!repickedPoolMatch.find()) throw new RuntimeException("missing sim.versions.pool_id from stackedBuild");
        String repickedPoolId = repickedPoolMatch.group(1);
        HttpRequest repickedReq = HttpRequest.newBuilder()
            .uri(URI.create(baseUrl + "/api/v1/dfs/slates/96108/optimizer/lineups"))
            .header("Authorization", "Bearer " + apiKey)
            .header("Content-Type", "application/json")
            .header("Prefer", "wait")
            .POST(HttpRequest.BodyPublishers.ofString("{\"pool_id\":\"" + repickedPoolId + "\"," + "\"count\":10,\"sort_by\":\"top_1_pct\",\"diversity\":0.35,\"max_exposure\":35}"))
            .build();
        HttpResponse<String> repickedResp = http.send(repickedReq, HttpResponse.BodyHandlers.ofString());
        if (repickedResp.statusCode() >= 400) throw new RuntimeException("repicked: HTTP " + repickedResp.statusCode());
        System.out.println("repicked: HTTP " + repickedResp.statusCode());

    }
}
