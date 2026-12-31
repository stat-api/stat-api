# Audit Projected vs Actual Contest Ownership — DFS
# Generated from schema/api/examples/dfs-projected-vs-actual-ownership.yml — do not edit.
import json
import os
from urllib.request import Request, urlopen

BASE_URL = os.environ.get("STAT_API_BASE_URL", "https://api.stat-api.com").rstrip("/")
API_KEY = os.environ.get("STAT_API_KEY", "")

# Pull pre-lock projected ownership for the slate
projected_own_req = Request(
    f"{BASE_URL}/api/v1/dfs/slates/96108/ownership",
    headers={
        "Authorization": f"Bearer {API_KEY}",
        "User-Agent": "stat-api-cookbook/1.0",
    },
)
with urlopen(projected_own_req) as resp:
    projected_own = json.loads(resp.read())
    print(f"projectedOwn: HTTP {resp.status}")

# Pull actual post-lock ownership for the flagship contest
actual_own_req = Request(
    f"{BASE_URL}/api/v1/dfs/contests/144526/ownership",
    headers={
        "Authorization": f"Bearer {API_KEY}",
        "User-Agent": "stat-api-cookbook/1.0",
    },
)
with urlopen(actual_own_req) as resp:
    actual_own = json.loads(resp.read())
    print(f"actualOwn: HTTP {resp.status}")

# Compare flagship GPP vs cash ownership on the slate
cross_contest_own_req = Request(
    f"{BASE_URL}/api/v1/dfs/slates/96108/contest-ownership?contest=144526&mode=percentage",
    headers={
        "Authorization": f"Bearer {API_KEY}",
        "User-Agent": "stat-api-cookbook/1.0",
    },
)
with urlopen(cross_contest_own_req) as resp:
    cross_contest_own = json.loads(resp.read())
    print(f"crossContestOwn: HTTP {resp.status}")
