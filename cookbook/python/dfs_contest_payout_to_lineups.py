# Target a Flagship Contest's Payouts & Build Contrarian Lineups — DFS
# Generated from schema/api/examples/dfs-contest-payout-to-lineups.yml — do not edit.
import json
import os
from urllib.request import Request, urlopen

BASE_URL = os.environ.get("STAT_API_BASE_URL", "https://api.stat-api.com").rstrip("/")
API_KEY = os.environ.get("STAT_API_KEY", "")

# Discover the week's marquee NFL contests
marquee_req = Request(
    f"{BASE_URL}/api/v1/dfs/marquee?league=nfl&season=2026&week=1",
    headers={
        "Authorization": f"Bearer {API_KEY}",
        "User-Agent": "stat-api-cookbook/1.0",
    },
)
with urlopen(marquee_req) as resp:
    marquee = json.loads(resp.read())
    print(f"marquee: HTTP {resp.status}")

# Inspect the contest's payout curve
payouts_req = Request(
    f"{BASE_URL}/api/v1/dfs/contests/144526/payouts",
    headers={
        "Authorization": f"Bearer {API_KEY}",
        "User-Agent": "stat-api-cookbook/1.0",
    },
)
with urlopen(payouts_req) as resp:
    payouts = json.loads(resp.read())
    print(f"payouts: HTTP {resp.status}")

# Pull contest-scoped projections
contest_projections_req = Request(
    f"{BASE_URL}/api/v1/dfs/contests/144526/projections",
    headers={
        "Authorization": f"Bearer {API_KEY}",
        "User-Agent": "stat-api-cookbook/1.0",
    },
)
with urlopen(contest_projections_req) as resp:
    contest_projections = json.loads(resp.read())
    print(f"contestProjections: HTTP {resp.status}")

# Build 20 contrarian SIM lineups for this contest
lineups_payload = {
    "count": 20,
    "mode": "sim",
    "style": "contrarian",
    "diversity": 0.25,
    "max_exposure": 50,
}
lineups_req = Request(
    f"{BASE_URL}/api/v1/dfs/contests/144526/optimizer/lineups",
    data=json.dumps(lineups_payload).encode("utf-8"),
    method="POST",
    headers={
        "Authorization": f"Bearer {API_KEY}",
        "Content-Type": "application/json",
        "User-Agent": "stat-api-cookbook/1.0",
        "Prefer": "wait",
    },
)
with urlopen(lineups_req) as resp:
    lineups = json.loads(resp.read())
    print(f"lineups: HTTP {resp.status}")
