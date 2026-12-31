# Use Game Simulations to Find a Shootout & Stack It — DFS
# Generated from schema/api/examples/dfs-game-sim-to-stacked-lineups.yml — do not edit.
import json
import os
from urllib.request import Request, urlopen

BASE_URL = os.environ.get("STAT_API_BASE_URL", "https://api.stat-api.com").rstrip("/")
API_KEY = os.environ.get("STAT_API_KEY", "")

# Simulate an NFL game to inspect shootout upside
game_sim_payload = {
    "game_id": 43418,
    "n_draws": 1000,
    "include": {
        "summary": True,
        "distributions": True,
        "scorebox": False,
        "pbp": False,
    },
}
game_sim_req = Request(
    f"{BASE_URL}/api/v1/sim/nfl/run",
    data=json.dumps(game_sim_payload).encode("utf-8"),
    method="POST",
    headers={
        "Authorization": f"Bearer {API_KEY}",
        "Content-Type": "application/json",
        "User-Agent": "stat-api-cookbook/1.0",
    },
)
with urlopen(game_sim_req) as resp:
    game_sim = json.loads(resp.read())
    print(f"gameSim: HTTP {resp.status}")

# Build stacked lineups weighted toward a shootout
stacked_build_payload = {
    "count": 20,
    "mode": "sim",
    "style": "balanced",
    "diversity": 0.25,
    "max_exposure": 50,
    "stacks": [
        {
            "positions": ["QB", "WR", "WR|TE"],
            "teams": ["BUF"],
            "bring_back": 1,
            "bring_back_positions": ["WR", "TE"],
            "min_exposure": 40,
        },
    ],
    "scenarios": [
        {
            "game_id": 43408,
            "custom": [
                {
                    "label": "Shootout (55+ pts)",
                    "probability_pct": 45,
                    "filters": [
                        {
                            "metric": "total_points",
                            "op": "gte",
                            "value": 55,
                        },
                    ],
                },
            ],
        },
    ],
}
stacked_build_req = Request(
    f"{BASE_URL}/api/v1/dfs/slates/96108/optimizer/lineups",
    data=json.dumps(stacked_build_payload).encode("utf-8"),
    method="POST",
    headers={
        "Authorization": f"Bearer {API_KEY}",
        "Content-Type": "application/json",
        "User-Agent": "stat-api-cookbook/1.0",
        "Prefer": "wait",
    },
)
with urlopen(stacked_build_req) as resp:
    stacked_build = json.loads(resp.read())
    print(f"stackedBuild: HTTP {resp.status}")

# Re-pick top 1% ceiling lineups in under 50ms
repicked_payload = {"pool_id": stacked_build["sim"]["versions"]["pool_id"], **{
    "count": 10,
    "sort_by": "top_1_pct",
    "diversity": 0.35,
    "max_exposure": 35,
}}
repicked_req = Request(
    f"{BASE_URL}/api/v1/dfs/slates/96108/optimizer/lineups",
    data=json.dumps(repicked_payload).encode("utf-8"),
    method="POST",
    headers={
        "Authorization": f"Bearer {API_KEY}",
        "Content-Type": "application/json",
        "User-Agent": "stat-api-cookbook/1.0",
        "Prefer": "wait",
    },
)
with urlopen(repicked_req) as resp:
    repicked = json.loads(resp.read())
    print(f"repicked: HTTP {resp.status}")
