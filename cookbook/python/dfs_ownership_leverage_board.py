# Build a Pre-Lock Ownership Leverage Board — DFS
# Generated from schema/api/examples/dfs-ownership-leverage-board.yml — do not edit.
import json
import os
from urllib.request import Request, urlopen

BASE_URL = os.environ.get("STAT_API_BASE_URL", "https://api.stat-api.com").rstrip("/")
API_KEY = os.environ.get("STAT_API_KEY", "")

# Find the NFL Sunday Main slate
slates_req = Request(
    f"{BASE_URL}/api/v1/dfs/slates?date=2026-09-13&league=nfl&operator=draftkings",
    headers={
        "Authorization": f"Bearer {API_KEY}",
        "User-Agent": "stat-api-cookbook/1.0",
    },
)
with urlopen(slates_req) as resp:
    slates = json.loads(resp.read())
    print(f"slates: HTTP {resp.status}")

# Pull slate player projections
projections_req = Request(
    f"{BASE_URL}/api/v1/dfs/slates/96108/projections",
    headers={
        "Authorization": f"Bearer {API_KEY}",
        "User-Agent": "stat-api-cookbook/1.0",
    },
)
with urlopen(projections_req) as resp:
    projections = json.loads(resp.read())
    print(f"projections: HTTP {resp.status}")

# Pull pre-lock projected ownership
ownership_req = Request(
    f"{BASE_URL}/api/v1/dfs/slates/96108/ownership",
    headers={
        "Authorization": f"Bearer {API_KEY}",
        "User-Agent": "stat-api-cookbook/1.0",
    },
)
with urlopen(ownership_req) as resp:
    ownership = json.loads(resp.read())
    print(f"ownership: HTTP {resp.status}")
