import { describe, expect, test } from 'bun:test';
import {
  createWorkstationAppClient,
  formatVersionEtag,
  StatApiAppClient,
} from '../src/app/index.js';
import { AuthenticationError, StatApiError } from '../src/core/error.js';

describe('@stat-api/client/app — first-party workstation persistence client', () => {
  test('hydrates slate state and saves settings with verified JWT + If-Match ETag', async () => {
    const seen: Array<{
      method: string;
      url: string;
      auth: string | null;
      ifMatch: string | null;
      body: string | null;
    }> = [];
    const app = createWorkstationAppClient({
      baseUrl: 'https://workstation.test',
      getAccessToken: () => 'eyJ.valid.jwt',
      fetch: (async (input, init) => {
        const headers = new Headers(init?.headers);
        seen.push({
          method: init?.method ?? 'GET',
          url: String(input),
          auth: headers.get('Authorization'),
          ifMatch: headers.get('If-Match'),
          body: init?.body ? String(init.body) : null,
        });
        const url = String(input);
        if (url.endsWith('/slates/1237135/state')) {
          return new Response(
            JSON.stringify({
              slate_id: 1237135,
              settings: {
                slate_id: 1237135,
                preset_id: null,
                settings: { lineupCount: 25 },
                game_overrides: {},
                version: 3,
                updated_at: '2026-11-19T20:00:00Z',
              },
              players: [],
              stack_rules: [],
              player_groups: [],
            }),
            { status: 200, headers: { ETag: 'W/"v3"' } },
          );
        }
        return new Response(
          JSON.stringify({
            slate_id: 1237135,
            preset_id: null,
            settings: { lineupCount: 30 },
            game_overrides: {},
            version: 4,
            updated_at: '2026-11-19T20:01:00Z',
          }),
          { status: 200, headers: { ETag: 'W/"v4"' } },
        );
      }) as typeof globalThis.fetch,
    });

    const hydrated = await app.getSlateState(1237135);
    expect(hydrated.data.settings.version).toBe(3);
    expect(hydrated.etag).toBe('W/"v3"');

    const saved = await app.saveSlateSettings(
      1237135,
      { settings: { lineupCount: 30 }, expected_version: 3 },
      { ifMatch: formatVersionEtag(3) },
    );
    expect(saved.data.version).toBe(4);
    expect(saved.etag).toBe('W/"v4"');

    expect(seen).toHaveLength(2);
    expect(seen[0].url).toBe(
      'https://workstation.test/api/v1/app/workstation/slates/1237135/state',
    );
    expect(seen[0].auth).toBe('Bearer eyJ.valid.jwt');
    expect(seen[1].method).toBe('PUT');
    expect(seen[1].ifMatch).toBe('W/"v3"');
  });

  test('propagates 401 Unauthorized and 409 Conflict as typed SDK errors', async () => {
    const app401 = new StatApiAppClient({
      baseUrl: 'https://workstation.test',
      getAccessToken: () => 'expired.jwt',
      fetch: (async () =>
        new Response(
          JSON.stringify({
            error: 'unauthorized',
            message: 'Authentication required',
            status: 401,
          }),
          { status: 401 },
        )) as typeof globalThis.fetch,
    });
    await expect(app401.getPreferences()).rejects.toBeInstanceOf(AuthenticationError);

    const app409 = new StatApiAppClient({
      baseUrl: 'https://workstation.test',
      getAccessToken: () => 'valid.jwt',
      fetch: (async () =>
        new Response(
          JSON.stringify({ error: 'conflict', message: 'version conflict', status: 409 }),
          { status: 409 },
        )) as typeof globalThis.fetch,
    });
    try {
      await app409.saveSlateSettings(
        1237135,
        { settings: { lineupCount: 10 }, expected_version: 1 },
        { ifMatch: 'W/"v1"' },
      );
      throw new Error('expected 409 conflict');
    } catch (err) {
      expect(err).toBeInstanceOf(StatApiError);
      expect((err as StatApiError).status).toBe(409);
    }
  });
});
