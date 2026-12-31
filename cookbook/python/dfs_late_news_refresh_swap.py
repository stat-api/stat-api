# Refresh Projections on Late News & Late-Swap Entries CSV — DFS
# Generated from schema/api/examples/dfs-late-news-refresh-swap.yml — do not edit.
import json
import os
from urllib.request import Request, urlopen

BASE_URL = os.environ.get("STAT_API_BASE_URL", "https://api.stat-api.com").rstrip("/")
API_KEY = os.environ.get("STAT_API_KEY", "")

# Pull refreshed slate projections after late news
latest_projections_req = Request(
    f"{BASE_URL}/api/v1/dfs/slates/96108/projections",
    headers={
        "Authorization": f"Bearer {API_KEY}",
        "User-Agent": "stat-api-cookbook/1.0",
    },
)
with urlopen(latest_projections_req) as resp:
    latest_projections = json.loads(resp.read())
    print(f"latestProjections: HTTP {resp.status}")

# Late-swap unlocked slots in your Entries CSV
swapped_payload = {
    "mode": "optimizer",
    "min_points_gain": 0.5,
    "entries_csv": "Entry ID,Contest Name,Contest ID,Entry Fee,QB,RB,RB,WR,WR,WR,TE,FLEX,DST\n4401928311,NFL $3.5M Millionaire,193028206,$5,Josh Allen (1214101),Jahmyr Gibbs (1214154),Bijan Robinson (1214160),Ja'Marr Chase (1214201),Nico Collins (1214215),Zay Flowers (1214228),Trey McBride (1214301),Khalil Shakir (1214240),Texans (1214401)",
}
swapped_req = Request(
    f"{BASE_URL}/api/v1/dfs/slates/96108/optimizer/lineups",
    data=json.dumps(swapped_payload).encode("utf-8"),
    method="POST",
    headers={
        "Authorization": f"Bearer {API_KEY}",
        "Content-Type": "application/json",
        "User-Agent": "stat-api-cookbook/1.0",
        "Prefer": "wait",
    },
)
with urlopen(swapped_req) as resp:
    swapped = json.loads(resp.read())
    print(f"swapped: HTTP {resp.status}")
