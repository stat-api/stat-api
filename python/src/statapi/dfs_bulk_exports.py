"""Typed Python client for the Async DFS Bulk Download Builder API (/api/v1/dfs/bulk-exports/*)."""

from __future__ import annotations

import time
import urllib.error
import urllib.parse
import urllib.request
from collections.abc import Mapping
from pathlib import Path
from typing import Any, Literal, TypedDict

from .errors import StatApiError, error_for_status
from .transport import HttpTransport

BulkSport = Literal["nfl", "nba", "mlb", "nhl", "golf"]
BulkOperator = Literal["draftkings", "fanduel"]
BulkGameType = Literal["classic", "single_game"]
BulkContestType = Literal["gpp", "cash"]
CashSubtype = Literal["double_up", "fifty_fifty"]
CompletenessMode = Literal["complete_only", "any_lineups", "all_listed"]
TopNRankBy = Literal["prize_pool", "entry_count"]
ExportFormat = Literal["csv", "jsonl", "parquet"]
ExportLayout = Literal["combined", "per_entity"]
BulkDataset = Literal[
    "player_pool",
    "payouts",
    "actual_ownership",
    "standings",
    "lineups",
    "slate_projections",
    "projected_ownership",
    "box_scores",
    "vegas_lines",
    "player_props",
    "injuries",
    "stacks",
]


class BulkExportSpec(TypedDict, total=False):
    sports: list[BulkSport]
    operators: list[BulkOperator]
    seasons: list[int]
    nfl_weeks: list[str]
    date_from: str
    date_to: str
    contest_ids: list[str]
    slate_ids: list[int]
    game_types: list[BulkGameType]
    main_slates_only: bool
    contest_types: list[BulkContestType]
    cash_subtypes: list[CashSubtype]
    max_entries_per_user_min: int
    max_entries_per_user_max: int
    entry_fee_min_cents: int
    entry_fee_max_cents: int
    prize_pool_min_cents: int
    prize_pool_max_cents: int
    entry_count_min: int
    entry_count_max: int
    name_contains: str
    completeness: CompletenessMode
    top_n_per_slate: int
    top_n_rank_by: TopNRankBy
    datasets: list[BulkDataset]
    enrich_lineups_with_stats: bool
    include_league_player_ids: bool
    format: ExportFormat
    layout: ExportLayout


class BulkExportFilePart(TypedDict):
    part_index: int
    file_name: str
    bytes_size: int
    sha256_hex: str
    entry_count: int
    download_path: str


class BulkExportEstimate(TypedDict):
    matched_slates: int
    matched_contests: int
    date_min: str | None
    date_max: str | None
    exceeds_job_limits: bool
    limit_warning: str | None
    completeness: dict[str, int]
    by_sport_year: list[dict[str, Any]]
    datasets: list[dict[str, Any]]
    quota: dict[str, Any]
    estimated_bytes: int
    estimated_parts: int
    estimated_seconds: int
    preview_capped: bool
    preview_contests: list[dict[str, Any]]
    unresolved_contest_ids: list[str]
    unresolved_slate_ids: list[int]


class BulkExportJobResponse(TypedDict):
    id: str
    status: str
    cancel_requested: bool
    format: str
    layout: str
    datasets: list[str]
    matched_slates: int
    matched_contests: int
    processed_items: int
    total_items: int
    progress_pct: int
    current_stage: str | None
    raw_lineups: int
    grace_lineups: int
    reserved_records: int
    charged_records: int
    total_bytes: int
    part_count: int
    missing_count: int
    error_message: str | None
    created_at: str
    started_at: str | None
    completed_at: str | None
    expires_at: str | None
    spec: BulkExportSpec
    files: list[BulkExportFilePart]


class BulkExportJobListResponse(TypedDict):
    jobs: list[BulkExportJobResponse]
    active_jobs: int
    max_active_jobs: int


class DownloadTicketResponse(TypedDict):
    download_url: str
    file_name: str
    bytes_size: int
    expires_at: str


class _CrossOriginStripAuthRedirectHandler(urllib.request.HTTPRedirectHandler):
    """Strips API credentials on cross-host redirects (e.g. 302 to presigned Cloudflare R2 URLs)."""

    def redirect_request(  # type: ignore[override]
        self,
        req: urllib.request.Request,
        fp: Any,
        code: int,
        msg: str,
        headers: Any,
        newurl: str,
    ) -> urllib.request.Request | None:
        new_req = super().redirect_request(req, fp, code, msg, headers, newurl)
        if new_req is not None:
            old_netloc = urllib.parse.urlparse(req.full_url).netloc.lower()
            new_netloc = urllib.parse.urlparse(newurl).netloc.lower()
            if old_netloc != new_netloc:
                new_req.remove_header("Authorization")
                new_req.remove_header("X-api-key")
        return new_req


_DOWNLOAD_OPENER = urllib.request.build_opener(_CrossOriginStripAuthRedirectHandler())


class DfsBulkExportsResource:
    """Async Bulk Download Builder endpoints mounted under ``api.dfs.bulk_exports``."""

    def __init__(self, transport: HttpTransport) -> None:
        self._transport = transport

    def estimate(self, spec: BulkExportSpec | Mapping[str, object]) -> BulkExportEstimate:
        """Zero-cost pre-flight cohort counts, 60-day grace check, and sample preview."""
        body, _ = self._transport.post("/api/v1/dfs/bulk-exports/estimate", spec)
        return body

    def create(self, spec: BulkExportSpec | Mapping[str, object]) -> BulkExportJobResponse:
        """Enqueue an async bulk archive job (Pro / Elite / DFS add-on)."""
        body, _ = self._transport.post("/api/v1/dfs/bulk-exports", spec)
        return body

    def list(self, *, limit: int | None = None) -> BulkExportJobListResponse:
        """List recent bulk export jobs for the authenticated account (0 records)."""
        params = {"limit": limit} if limit is not None else None
        body, _ = self._transport.request("/api/v1/dfs/bulk-exports", params)
        return body

    def get(self, job_id: str) -> BulkExportJobResponse:
        """Fetch live status, progress, and downloadable ZIP parts for one job (0 records)."""
        encoded = urllib.parse.quote(job_id, safe="")
        body, _ = self._transport.request(f"/api/v1/dfs/bulk-exports/{encoded}")
        return body

    def cancel(self, job_id: str) -> BulkExportJobResponse:
        """Cancel a queued or running job and refund any reserved records."""
        encoded = urllib.parse.quote(job_id, safe="")
        body, _ = self._transport.post(f"/api/v1/dfs/bulk-exports/{encoded}/cancel", {})
        return body

    def mint_download_ticket(self, job_id: str, part: int = 1) -> DownloadTicketResponse:
        """Mint a 5-minute presigned R2 URL or HMAC download ticket for one finalized ZIP part."""
        encoded = urllib.parse.quote(job_id, safe="")
        body, _ = self._transport.post(
            f"/api/v1/dfs/bulk-exports/{encoded}/files/{part}/ticket", {}
        )
        return body

    def wait_for_completion(
        self,
        job_id: str,
        *,
        poll_interval: float = 2.0,
        timeout_seconds: float = 1800.0,
    ) -> BulkExportJobResponse:
        """Poll ``get(job_id)`` until the job reaches a terminal state."""
        deadline = time.monotonic() + timeout_seconds
        while True:
            job = self.get(job_id)
            if job.get("status") not in ("queued", "running"):
                return job
            if time.monotonic() >= deadline:
                raise TimeoutError(f"bulk export job {job_id} did not finish within {timeout_seconds}s")
            time.sleep(poll_interval)

    def download_part(
        self,
        job_id: str,
        part: int = 1,
        *,
        dest_path: str | Path | None = None,
        chunk_size: int = 1 << 20,
    ) -> bytes | Path:
        """Stream a finalized ZIP part to ``dest_path`` (or return bytes when ``dest_path`` is None)."""
        encoded = urllib.parse.quote(job_id, safe="")
        path = f"/api/v1/dfs/bulk-exports/{encoded}/files/{part}"
        url = f"{self._transport._base_url}{path}"  # noqa: SLF001
        req = urllib.request.Request(
            url,
            method="GET",
            headers={
                "Authorization": f"Bearer {self._transport._api_key}",  # noqa: SLF001
                "User-Agent": self._transport._user_agent,  # noqa: SLF001
                "Accept": "application/zip, application/octet-stream",
            },
        )
        try:
            with _DOWNLOAD_OPENER.open(req, timeout=self._transport._timeout) as resp:  # noqa: SLF001
                if dest_path is not None:
                    out = Path(dest_path)
                    out.parent.mkdir(parents=True, exist_ok=True)
                    with out.open("wb") as fh:
                        while True:
                            buf = resp.read(chunk_size)
                            if not buf:
                                break
                            fh.write(buf)
                    return out
                return resp.read()
        except urllib.error.HTTPError as exc:
            raw = exc.read()
            try:
                import json

                body: Any = json.loads(raw.decode("utf-8")) if raw else None
            except Exception:
                body = raw.decode("utf-8", errors="replace")
            raise error_for_status(exc.code, body, path) from None
        except urllib.error.URLError as exc:
            raise StatApiError(
                0,
                {"error": "connection_error", "message": str(exc.reason)},
                path,
            ) from exc
