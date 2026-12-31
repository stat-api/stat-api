import { describe, expect, it } from 'bun:test';
import { StatApi } from '../src/index.js';

describe('dfs.bulkExports SDK resource', () => {
  it('calls estimate, create, list, get, cancel, ticket, and downloadPart on expected routes', async () => {
    const calls: { url: string; method: string; body?: string }[] = [];
    const jobId = '11111111-1111-1111-1111-111111111111';

    const mockFetch: typeof globalThis.fetch = async (input, init) => {
      const url = typeof input === 'string' ? input : input.toString();
      const method = init?.method ?? 'GET';
      calls.push({ url, method, body: typeof init?.body === 'string' ? init.body : undefined });

      if (url.endsWith('/files/1')) {
        return new Response(new Uint8Array([80, 75, 3, 4]), {
          status: 200,
          headers: {
            'Content-Type': 'application/zip',
            'Content-Disposition': 'attachment; filename="bulk.zip"',
          },
        });
      }
      if (url.endsWith('/ticket')) {
        return Response.json({
          download_url: `/api/v1/dfs/bulk-exports/${jobId}/files/1?ticket=abc`,
          file_name: 'bulk.zip',
          bytes_size: 4,
          expires_at: '2026-12-29T04:00:00Z',
        });
      }
      if (url.endsWith('/estimate')) {
        return Response.json({ matched_slates: 1, matched_contests: 2 });
      }
      if (method === 'GET' && url.includes('/bulk-exports?limit=5')) {
        return Response.json({ jobs: [], active_jobs: 0, max_active_jobs: 2 });
      }
      return Response.json(
        { id: jobId, status: 'completed', files: [] },
        { status: method === 'POST' ? 201 : 200 },
      );
    };

    const api = new StatApi({
      apiKey: 'sa_test_key',
      baseUrl: 'https://api.stat-api.com',
      fetch: mockFetch,
    });
    const spec = {
      sports: ['nfl' as const],
      seasons: [2025],
      datasets: ['player_pool' as const],
      format: 'parquet' as const,
    };

    await api.dfs.bulkExports.estimate(spec);
    await api.dfs.bulkExports.create(spec);
    await api.dfs.bulkExports.list({ limit: 5 });
    await api.dfs.bulkExports.get(jobId);
    await api.dfs.bulkExports.cancel(jobId);
    const ticket = await api.dfs.bulkExports.mintDownloadTicket(jobId, 1);
    expect(api.dfs.bulkExports.resolveDownloadUrl(ticket)).toBe(
      `https://api.stat-api.com/api/v1/dfs/bulk-exports/${jobId}/files/1?ticket=abc`,
    );
    expect(
      api.dfs.bulkExports.resolveDownloadUrl({
        download_url:
          'https://acct.r2.cloudflarestorage.com/exports/bulk-exports/v1/abc/bulk.zip?X-Amz-Signature=deadbeef',
        file_name: 'bulk.zip',
        bytes_size: 4,
        expires_at: '2026-12-29T04:00:00Z',
      }),
    ).toBe(
      'https://acct.r2.cloudflarestorage.com/exports/bulk-exports/v1/abc/bulk.zip?X-Amz-Signature=deadbeef',
    );
    const file = await api.dfs.bulkExports.downloadPart(jobId, 1);
    expect(file.fileName).toBe('bulk.zip');
    expect(file.data.byteLength).toBe(4);

    expect(calls.map((c) => `${c.method} ${c.url}`)).toEqual([
      'POST https://api.stat-api.com/api/v1/dfs/bulk-exports/estimate',
      'POST https://api.stat-api.com/api/v1/dfs/bulk-exports',
      'GET https://api.stat-api.com/api/v1/dfs/bulk-exports?limit=5',
      `GET https://api.stat-api.com/api/v1/dfs/bulk-exports/${jobId}`,
      `POST https://api.stat-api.com/api/v1/dfs/bulk-exports/${jobId}/cancel`,
      `POST https://api.stat-api.com/api/v1/dfs/bulk-exports/${jobId}/files/1/ticket`,
      `GET https://api.stat-api.com/api/v1/dfs/bulk-exports/${jobId}/files/1`,
    ]);
  });
});
