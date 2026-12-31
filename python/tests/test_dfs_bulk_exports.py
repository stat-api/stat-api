"""Unit tests for api.dfs.bulk_exports in the statapi Python SDK."""

from __future__ import annotations

import json
import os
import sys
import tempfile
import threading
import unittest
from http.server import BaseHTTPRequestHandler, HTTPServer
from pathlib import Path
from typing import Any

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "src"))

from statapi import StatApi  # noqa: E402

Reply = tuple[int, Any, dict[str, str]]


class _FakeServer(HTTPServer):
    def __init__(self) -> None:
        super().__init__(("127.0.0.1", 0), _Handler)
        self.replies: list[Reply] = []
        self.requests: list[tuple[str, str, bytes, dict[str, str]]] = []

    @property
    def base_url(self) -> str:
        return f"http://127.0.0.1:{self.server_address[1]}"


class _Handler(BaseHTTPRequestHandler):
    server: _FakeServer  # type: ignore[assignment]

    def do_GET(self) -> None:  # noqa: N802
        self._respond("GET", b"")

    def do_POST(self) -> None:  # noqa: N802
        length = int(self.headers.get("Content-Length", "0"))
        body = self.rfile.read(length) if length > 0 else b""
        self._respond("POST", body)

    def _respond(self, method: str, req_body: bytes) -> None:
        self.server.requests.append((method, self.path, req_body, {k.lower(): v for k, v in self.headers.items()}))
        status, body, headers = self.server.replies.pop(0)
        if isinstance(body, bytes):
            payload = body
            ctype = "application/zip"
        else:
            payload = json.dumps(body).encode("utf-8")
            ctype = "application/json"
        self.send_response(status)
        self.send_header("Content-Type", ctype)
        self.send_header("Content-Length", str(len(payload)))
        for k, v in headers.items():
            self.send_header(k, v)
        self.end_headers()
        self.wfile.write(payload)

    def log_message(self, format: str, *args: Any) -> None:  # noqa: A002
        return


class TestDfsBulkExports(unittest.TestCase):
    def setUp(self) -> None:
        self.srv = _FakeServer()
        self.thread = threading.Thread(target=self.srv.serve_forever, daemon=True)
        self.thread.start()
        self.api = StatApi(api_key="sa_test_key", base_url=self.srv.base_url)

    def tearDown(self) -> None:
        self.srv.shutdown()
        self.srv.server_close()

    def test_estimate_create_poll_and_download_part(self) -> None:
        r2_srv = _FakeServer()
        r2_thread = threading.Thread(target=r2_srv.serve_forever, daemon=True)
        r2_thread.start()
        try:
            job_id = "11111111-1111-1111-1111-111111111111"
            self.srv.replies = [
                (200, {"matched_slates": 1, "matched_contests": 2, "quota": {"billable_records": 0}}, {}),
                (201, {"id": job_id, "status": "queued", "files": []}, {}),
                (200, {"id": job_id, "status": "completed", "files": [{"part_index": 1, "file_name": "a.zip"}]}, {}),
                (302, b"", {"Location": f"{r2_srv.base_url}/r2-object/a.zip?X-Amz-Signature=deadbeef"}),
            ]
            r2_srv.replies = [
                (200, b"PK\x03\x04mock-zip-bytes", {}),
            ]
            spec = {"sports": ["nfl"], "seasons": [2025], "datasets": ["player_pool"], "format": "parquet"}
            est = self.api.dfs.bulk_exports.estimate(spec)
            self.assertEqual(est["matched_contests"], 2)

            created = self.api.dfs.bulk_exports.create(spec)
            self.assertEqual(created["id"], job_id)

            done = self.api.dfs.bulk_exports.wait_for_completion(job_id, poll_interval=0.01)
            self.assertEqual(done["status"], "completed")

            with tempfile.TemporaryDirectory() as tmp:
                out = Path(tmp) / "export.zip"
                saved = self.api.dfs.bulk_exports.download_part(job_id, 1, dest_path=out)
                self.assertEqual(saved, out)
                self.assertEqual(out.read_bytes(), b"PK\x03\x04mock-zip-bytes")

            methods_paths = [(m, p) for m, p, _, _ in self.srv.requests]
            self.assertEqual(
                methods_paths,
                [
                    ("POST", "/api/v1/dfs/bulk-exports/estimate"),
                    ("POST", "/api/v1/dfs/bulk-exports"),
                    ("GET", f"/api/v1/dfs/bulk-exports/{job_id}"),
                    ("GET", f"/api/v1/dfs/bulk-exports/{job_id}/files/1"),
                ],
            )
            self.assertEqual(len(r2_srv.requests), 1)
            r2_method, r2_path, _, r2_headers = r2_srv.requests[0]
            self.assertEqual(r2_method, "GET")
            self.assertEqual(r2_path, "/r2-object/a.zip?X-Amz-Signature=deadbeef")
            # Crucial for Cloudflare R2 presigned URLs: Authorization must be stripped on cross-origin 302.
            self.assertNotIn("authorization", r2_headers)
        finally:
            r2_srv.shutdown()
            r2_srv.server_close()


if __name__ == "__main__":
    unittest.main()
