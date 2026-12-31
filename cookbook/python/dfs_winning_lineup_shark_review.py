# Reverse-Engineer Winning Lineups & Scout Sharks — DFS
# Generated from schema/api/examples/dfs-winning-lineup-shark-review.yml — do not edit.
import json
import os
from urllib.request import Request, urlopen

BASE_URL = os.environ.get("STAT_API_BASE_URL", "https://api.stat-api.com").rstrip("/")
API_KEY = os.environ.get("STAT_API_KEY", "")

# Find a completed marquee contest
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

# Pull the top-25 contest standings
standings_req = Request(
    f"{BASE_URL}/api/v1/dfs/contests/144526/standings?limit=25",
    headers={
        "Authorization": f"Bearer {API_KEY}",
        "User-Agent": "stat-api-cookbook/1.0",
    },
)
with urlopen(standings_req) as resp:
    standings = json.loads(resp.read())
    print(f"standings: HTTP {resp.status}")

# Pull full actual contest ownership
contest_ownership_req = Request(
    f"{BASE_URL}/api/v1/dfs/contests/144526/ownership",
    headers={
        "Authorization": f"Bearer {API_KEY}",
        "User-Agent": "stat-api-cookbook/1.0",
    },
)
with urlopen(contest_ownership_req) as resp:
    contest_ownership = json.loads(resp.read())
    print(f"contestOwnership: HTTP {resp.status}")

# Inspect every lineup entered by the winner
winner_lineups_req = Request(
    f"{BASE_URL}/api/v1/dfs/contests/144526/users/jwussow28/lineups",
    headers={
        "Authorization": f"Bearer {API_KEY}",
        "User-Agent": "stat-api-cookbook/1.0",
    },
)
with urlopen(winner_lineups_req) as resp:
    winner_lineups = json.loads(resp.read())
    print(f"winnerLineups: HTTP {resp.status}")
