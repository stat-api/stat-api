import { describe, expect, test } from 'bun:test';
import {
  NotReadyError,
  type PortfolioOwnershipLadderView,
  type PortfolioSelectRequest,
  type SimLineupsRequest,
  StatApi,
} from '../src/index.js';

const SLATE_VIEW = {
  id: 1126128,
  league: 'nfl',
  operator: 'draftkings',
  name: 'Sun 1:00PM Classic',
  salary_cap: 50000,
  slots: ['QB', 'RB', 'RB', 'WR', 'WR', 'WR', 'TE', 'FLEX', 'DST'],
};

const CONTEST_VIEW = {
  contest_id: 91632452,
  name: 'Millionaire',
  archetype: 'gpp_mme',
  field_size: 1000,
  entry_fee_dollars: 20,
  prize_pool_dollars: 18000,
  first_place_prize_dollars: 5000,
  min_cash_dollars: 30,
  cash_line_rank: 200,
  paid_pct: 20,
  rake_pct: 10,
  payout_source: 'contest_payouts',
  payout_tiers: [],
};

describe('dfs.slates optimizer & SIM lineup methods', () => {
  test('optimizerLineups & optimizerLineupsCsv send response_format and parse JSON / CSV', async () => {
    const calls: Array<{ url: string; headers: Headers; body: string }> = [];
    const api = new StatApi({
      apiKey: 'test_key',
      baseUrl: 'https://example.test',
      fetch: (async (input, init) => {
        const headers = new Headers(init?.headers);
        calls.push({ url: String(input), headers, body: String(init?.body ?? '') });
        if (JSON.parse(String(init?.body)).response_format === 'csv') {
          return new Response('QB,RB\n1,2\n', {
            status: 200,
            headers: { 'content-type': 'text/csv' },
          });
        }
        return new Response(
          JSON.stringify({
            slate: SLATE_VIEW,
            source: { name: 'STAT_API_LATEST', version: null, updated_at: null, test_input: false },
            warnings: [],
            portfolio: {
              lineup_count: 1,
              unique_players: 9,
              mean_projected_points: 150,
              mean_salary: 49900,
              mean_pairwise_overlap: 0,
              diversity: {
                structural_overlap_diversity: 1,
                mean_pairwise_jaccard_distance: 1,
                max_pair_overlap: 0,
                overlap_histogram: [0],
                normalized_exposure_entropy: 1,
                effective_players_shannon: 9,
                effective_players_hhi: 9,
                mean_pairwise_points_corr: null,
                mean_pairwise_payout_corr: null,
                diversification_ratio_pts: null,
                composite_diversity_score: 0.9,
              },
              exposures: [],
              min_exposure_shortfalls: [],
            },
            lineups: [],
            diagnostics: {
              requested: 1,
              candidate_pool_size: 10,
              built: 1,
              max_overlap: 8,
              excluded: {
                no_projection: 0,
                zero_projection: 0,
                game_started: 0,
                no_game: 0,
                no_salary: 0,
                team_not_in_game: 0,
                by_caller: 0,
                below_depth: 0,
                refused: {},
              },
              optimizer_ms: 10,
              total_ms: 15,
            },
          }),
          { status: 200, headers: { 'content-type': 'application/json' } },
        );
      }) as typeof globalThis.fetch,
    });

    const jsonRes = await api.dfs.slates.optimizerLineups(1126128, {
      lineup_count: 1,
      strategy_preset: 'auto',
      upside_dial: 70,
      leverage_dial: 55,
      stacking_dial: 65,
      uniqueness_dial: 50,
      diversity_dial: 60,
    });
    expect(jsonRes.slate.id).toBe(1126128);
    expect(calls[0].url).toBe('https://example.test/api/v1/dfs/slates/1126128/optimizer/lineups');
    const sent = JSON.parse(calls[0].body);
    expect(sent.strategy_preset).toBe('auto');
    expect(sent.upside_dial).toBe(70);
    expect(sent.diversity_dial).toBe(60);

    const csvRes = await api.dfs.slates.optimizerLineupsCsv(1126128, { lineup_count: 1 });
    expect(csvRes).toContain('QB,RB');
    expect(calls[1].headers.get('Accept')).toContain('text/csv');
  });

  test('simLineups supports Prefer:wait and automatic 202 Location polling', async () => {
    let pollStep = 0;
    const seenPrefer: Array<string | null> = [];
    const seenUrls: string[] = [];
    const simPayload = {
      slate: SLATE_VIEW,
      contest: CONTEST_VIEW,
      source: { name: 'SIM', version: '1', updated_at: null, test_input: false },
      sim: {
        engine: 'nfl-play-sim/2.8.0',
        n_draws: 1000,
        draws: { building: 250, picking: 250, report: 500 },
        seed: 42,
        game_count: 10,
        scenarios_per_game: 5,
        simulated_field_lineups: 1000,
        sim_cache_hit: true,
        field_cache_hit: true,
        input_sha256: 'abc',
        versions: {
          engine_version: '1',
          draws_key: 'd',
          ownership_model_key: 'o',
          field_values_key: 'f',
          terms_hash: 't',
          rules_hash: 'r',
          pool_id: 'sk_1234',
        },
      },
      rules: {},
      games: [],
      player_pool: [],
      portfolio: {
        lineup_count: 1,
        total_entry_cost_dollars: 20,
        profitable_draws_pct: 50,
        payout: {
          ev_dollars: 25,
          net_ev_dollars: 5,
          roi_pct: 25,
          win_pct: 1,
          top_01_pct: 1.5,
          top_1_pct: 3,
          top_5_pct: 8,
          top_10_pct: 14,
          cash_pct: 25,
        },
        best_lineup_points: { mean: 150, sd: 10, p10: 130, p50: 150, p90: 170, p99: 190 },
        mean_lineup_points: 150,
        unique_players: 9,
        mean_pairwise_overlap: 0,
        mean_ownership_sum_pct: 90,
        mean_leverage_sum_pct: 10,
        exposures: { players: [], stacks: [], teams: [], games: [] },
        diversity: {
          structural_overlap_diversity: 1,
          mean_pairwise_jaccard_distance: 1,
          max_pair_overlap: 0,
          overlap_histogram: [0],
          normalized_exposure_entropy: 1,
          effective_players_shannon: 9,
          effective_players_hhi: 9,
          mean_pairwise_points_corr: null,
          mean_pairwise_payout_corr: null,
          diversification_ratio_pts: null,
          composite_diversity_score: 0.9,
        },
      },
      lineups: [],
      opponent_field: {
        summary: {},
        top_stacks: [],
        sample_lineups: [],
      },
      diagnostics: {
        requested: 1,
        candidate_pool_size: 10,
        built: 1,
        sort_by: 'roi',
        max_overlap: 8,
        excluded: {
          no_projection: 0,
          zero_projection: 0,
          game_started: 0,
          no_game: 0,
          no_salary: 0,
          team_not_in_game: 0,
          by_caller: 0,
          below_depth: 0,
          refused: {},
        },
        sim_ms: 10,
        field_ms: 10,
        optimizer_ms: 10,
        contest_eval_ms: 10,
        total_ms: 40,
      },
    };

    const api = new StatApi({
      apiKey: 'test_key',
      baseUrl: 'https://example.test',
      fetch: (async (input, init) => {
        const url = String(input);
        const hdrs = new Headers(init?.headers);
        seenUrls.push(url);
        seenPrefer.push(hdrs.get('Prefer'));
        if (hdrs.get('Prefer') === 'wait') {
          return new Response(JSON.stringify(simPayload), { status: 200 });
        }
        if (url.endsWith('/lineups')) {
          return new Response(
            JSON.stringify({
              job_id: 'simjob_1',
              kind: 'sim_lineups',
              slate_id: 1126128,
              status: 'queued',
              queue_position: 1,
              retry_after_seconds: 0,
              poll_url: '/api/v1/dfs/jobs/simjob_1',
            }),
            {
              status: 202,
              headers: {
                Location: '/api/v1/dfs/jobs/simjob_1',
                'Retry-After': '0',
              },
            },
          );
        }
        pollStep++;
        if (pollStep === 1) {
          return new Response(
            JSON.stringify({
              job_id: 'simjob_1',
              kind: 'sim_lineups',
              slate_id: 1126128,
              status: 'running',
              queue_position: 0,
              retry_after_seconds: 0,
              poll_url: '/api/v1/dfs/jobs/simjob_1',
            }),
            { status: 202, headers: { 'Retry-After': '0' } },
          );
        }
        return new Response(JSON.stringify(simPayload), { status: 200 });
      }) as typeof globalThis.fetch,
    });

    const waitRes = await api.dfs.slates.simLineups(1126128, { lineup_count: 1 }, { wait: true });
    expect(waitRes.sim.versions.pool_id).toBe('sk_1234');
    expect(seenPrefer[0]).toBe('wait');

    const contestRes = await api.dfs.contests.buildLineups(
      91632452,
      { lineup_count: 1 },
      { wait: true },
    );
    expect(contestRes.sim.versions.pool_id).toBe('sk_1234');
    expect(
      seenUrls.some((u) => u.endsWith('/api/v1/dfs/contests/91632452/optimizer/lineups')),
    ).toBe(true);

    const pollRes = await api.dfs.slates.simLineups(
      1126128,
      { lineup_count: 1 },
      { pollIntervalMs: 0 },
    );
    expect(pollRes.sim.versions.pool_id).toBe('sk_1234');
    expect(pollStep).toBe(2);
    expect(seenUrls.some((u) => u.endsWith('/api/v1/dfs/jobs/simjob_1'))).toBe(true);

    // Explicit manual start + poll + timeout guard
    pollStep = 0;
    const job = await api.dfs.slates.simLineupsStart(1126128, { lineup_count: 1 });
    expect(job.job_id).toBe('simjob_1');
    const pending = await api.dfs.slates.simJob(1126128, job.job_id);
    expect(pending.ready).toBe(false);
    const done = await api.dfs.slates.simJob(1126128, job.job_id);
    expect(done.ready).toBe(true);
    expect(done.result?.sim.versions.pool_id).toBe('sk_1234');

    // Immediate timeout throws NotReadyError on 202
    await expect(
      api.dfs.slates.simLineups(1126128, { lineup_count: 1 }, { timeoutMs: 0 }),
    ).rejects.toBeInstanceOf(NotReadyError);
  });

  test('dfs.contests.buildLineupsStart + strategies support dynamic getAccessToken', async () => {
    const seen: Array<{ url: string; method: string; body: string | null }> = [];
    const authHeaders: Array<string | null> = [];

    const api = new StatApi({
      getAccessToken: () => 'jwt_session_token',
      baseUrl: 'https://example.test',
      fetch: (async (input, init) => {
        const headers = new Headers(init?.headers);
        authHeaders.push(headers.get('Authorization'));
        const url = String(input);
        const method = init?.method ?? 'GET';
        seen.push({ url, method, body: typeof init?.body === 'string' ? init.body : null });
        if (url.endsWith('/contests/91632452/strategies')) {
          return new Response(
            JSON.stringify({
              strategy: 'optimal',
              explanation: {
                headline: 'Flagship Milly GPP (20 lineups)',
                summary: 'Top-heavy payout optimization.',
                pillars: [],
              },
              lineups_request: {
                lineup_count: 20,
                contest_id: 91632452,
                engine: 'sim',
                strategy: 'optimal',
              },
            }),
            { status: 200 },
          );
        }
        if (url.endsWith('/slates/1126128/strategies')) {
          return new Response(JSON.stringify({ strategy: 'optimal', slate_id: 1126128 }), {
            status: 200,
          });
        }
        return new Response(
          JSON.stringify({
            job_id: 'hero_job_1',
            kind: 'sim_lineups',
            slate_id: 1126128,
            status: 'queued',
            queue_position: 1,
            retry_after_seconds: 0,
            poll_url: '/api/v1/dfs/jobs/hero_job_1',
          }),
          { status: 202, headers: { Location: '/api/v1/dfs/jobs/hero_job_1', 'Retry-After': '0' } },
        );
      }) as typeof globalThis.fetch,
    });

    const strat = await api.dfs.contests.strategies(91632452, { count: 20 });
    expect(strat.strategy).toBe('optimal');
    expect(strat.explanation?.headline).toBe('Flagship Milly GPP (20 lineups)');
    expect(strat.lineups_request?.lineup_count).toBe(20);

    const slateStrat = await api.dfs.slates.strategies(1126128);
    expect(slateStrat.strategy).toBe('optimal');

    const job = await api.dfs.contests.buildLineupsStart(91632452, { lineup_count: 20 });
    expect(job.job_id).toBe('hero_job_1');
    expect(job.poll_url).toBe('/api/v1/dfs/jobs/hero_job_1');

    expect(seen[0]?.method).toBe('POST');
    expect(seen[1]?.method).toBe('GET');
    expect(seen[2]?.url).toContain('/api/v1/dfs/contests/91632452/optimizer/lineups');
    expect(authHeaders.every((h) => h === 'Bearer jwt_session_token')).toBe(true);
  });

  test('dfs.contests.settle POSTs synchronously to /settle and returns typed settlement', async () => {
    const seen: Array<{ url: string; method: string; body: string }> = [];
    const api = new StatApi({
      apiKey: 'test_key',
      baseUrl: 'https://example.test',
      fetch: (async (input, init) => {
        seen.push({
          url: String(input),
          method: String(init?.method ?? 'GET'),
          body: String(init?.body ?? ''),
        });
        return new Response(
          JSON.stringify({
            contest_id: 91632452,
            slate_id: 1126128,
            contest_name: 'Millionaire',
            mode: 'replace',
            contest: {
              real_entries_count: 147058,
              paid_places: 31618,
              entry_fee_dollars: 20,
              prize_pool_dollars: 2500000,
              first_place_prize_dollars: 1000000,
              min_cash_dollars: 30,
              real_winner_points: 270.3,
              real_cash_line_points: 182.4,
            },
            portfolio: {
              lineups_evaluated: 1,
              total_cost_dollars: 20,
              total_payout_dollars: 50,
              total_net_profit_dollars: 30,
              actual_roi_pct: 150,
              cashed_count: 1,
              cash_rate_pct: 100,
              best_rank: 4210,
            },
            lineups: [
              {
                index: 0,
                actual_points: 196.4,
                actual_rank: 4210,
                tied_count: 2,
                percentile: 97.14,
                actual_payout_dollars: 50,
                actual_net_profit_dollars: 30,
                actual_roi_pct: 150,
                cashed: true,
                player_points: [{ player_id: 101, actual_points: 28.4 }],
              },
            ],
            diagnostics: { cache_hit: true, settle_ms: 2, total_ms: 4 },
          }),
          { status: 200, headers: { 'content-type': 'application/json' } },
        );
      }) as typeof globalThis.fetch,
    });

    const res = await api.dfs.contests.settle(91632452, {
      mode: 'replace',
      lineups: [[101]],
    });
    expect(seen).toHaveLength(1);
    expect(seen[0].method).toBe('POST');
    expect(seen[0].url).toBe('https://example.test/api/v1/dfs/contests/91632452/settle');
    expect(JSON.parse(seen[0].body)).toEqual({ mode: 'replace', lineups: [[101]] });
    expect(res.mode).toBe('replace');
    expect(res.portfolio.best_rank).toBe(4210);
    expect(res.lineups[0].actual_payout_dollars).toBe(50);
    expect(res.diagnostics.cache_hit).toBe(true);
  });

  test('dfs.contests.scoreTargets & dfs.slates.scoreTargets support GET, POST what-if, Prefer:wait, and 202 polling', async () => {
    const seen: Array<{ url: string; method: string; prefer: string | null; body: string | null }> =
      [];
    let pollCalls = 0;
    const band = (rank: number, p50: number, payoutCents: number) => ({
      rank,
      top_pct: rank === 1 ? 0.1 : 20,
      payout_cents: payoutCents,
      payout_dollars: payoutCents / 100,
      payout_multiple: payoutCents / 2000,
      mean: p50 + 0.5,
      p50,
    });
    const targetsPayload = {
      slate: SLATE_VIEW,
      contest: CONTEST_VIEW,
      contest_class: 'gpp_large',
      field_distribution: {
        mean: 128.4,
        sd: 24.2,
        p50: 127.8,
        effective_distinct_entries: 980,
        duplicate_pair_rate: 0.0005,
        tail_scaling_applied: false,
      },
      targets: {
        contest_class: 'gpp_large',
        cash_line: band(200, 152.4, 3000),
        winning_score: band(1, 224.8, 500000),
        points_gap_win_to_cash: 72.4,
      },
      sim: {
        engine: 'nfl-play-sim/2.8.0',
        n_draws: 1000,
        report_draws: 500,
        seed: 42,
        simulated_field_lineups: 1000,
        sim_cache_hit: true,
        field_cache_hit: true,
        targets_cache_hit: false,
        sim_ms: 5,
        field_ms: 10,
        targets_ms: 3,
        total_ms: 18,
        versions: {
          engine_version: '1',
          draws_key: 'd',
          ownership_model_key: 'o',
          field_values_key: 'f',
          terms_hash: 't',
          rules_hash: 'r',
        },
      },
    };

    const api = new StatApi({
      apiKey: 'test_key',
      baseUrl: 'https://example.test',
      fetch: (async (input, init) => {
        const url = String(input);
        const method = String(init?.method ?? 'GET');
        const headers = new Headers(init?.headers);
        seen.push({
          url,
          method,
          prefer: headers.get('Prefer'),
          body: typeof init?.body === 'string' ? init.body : null,
        });
        if (url.endsWith('/contests/91632452/score-targets') && method === 'GET') {
          return new Response(
            JSON.stringify({
              job_id: 'st_job_1',
              kind: 'score_targets',
              contest_id: 91632452,
              status: 'queued',
              queue_position: 1,
              retry_after_seconds: 0,
              poll_url: '/api/v1/dfs/jobs/st_job_1',
            }),
            { status: 202, headers: { Location: '/api/v1/dfs/jobs/st_job_1', 'Retry-After': '0' } },
          );
        }
        if (url.endsWith('/api/v1/dfs/jobs/st_job_1')) {
          pollCalls++;
          return new Response(JSON.stringify(targetsPayload), { status: 200 });
        }
        return new Response(JSON.stringify(targetsPayload), { status: 200 });
      }) as typeof globalThis.fetch,
    });

    const getRes = await api.dfs.contests.scoreTargets(91632452, undefined, { pollIntervalMs: 0 });
    expect(getRes.targets.winning_score.p50).toBe(224.8);
    expect(getRes.targets.cash_line.payout_cents).toBe(3000);
    expect(pollCalls).toBe(1);

    const postRes = await api.dfs.contests.scoreTargets(
      91632452,
      { entry_fee_cents: 2500, field_size: 50000 },
      { wait: true },
    );
    expect(postRes.contest_class).toBe('gpp_large');

    const slateRes = await api.dfs.slates.scoreTargets(1126128, undefined, { wait: true });
    expect(slateRes.slate.id).toBe(1126128);

    expect(seen[0]).toEqual({
      url: 'https://example.test/api/v1/dfs/contests/91632452/score-targets',
      method: 'GET',
      prefer: null,
      body: null,
    });
    expect(seen[1]?.url).toBe('https://example.test/api/v1/dfs/jobs/st_job_1');
    expect(seen[2]?.method).toBe('POST');
    expect(seen[2]?.prefer).toBe('wait');
    expect(JSON.parse(seen[2]?.body ?? '{}')).toEqual({ entry_fee_cents: 2500, field_size: 50000 });
    expect(seen[3]).toEqual({
      url: 'https://example.test/api/v1/dfs/slates/1126128/score-targets',
      method: 'GET',
      prefer: 'wait',
      body: null,
    });
  });

  test('simLineups & simSelectPool wire portfolio_style, anchor_chalk_baseline, and ownership_ladder', async () => {
    const sentBodies: Record<string, unknown>[] = [];
    const ladder: PortfolioOwnershipLadderView = {
      slate_natural_mean_pct: 120,
      min_pct: 78,
      p10_pct: 86,
      p50_pct: 108,
      p90_pct: 132,
      max_pct: 146,
      min_ratio: 0.65,
      p10_ratio: 0.72,
      p50_ratio: 0.9,
      p90_ratio: 1.1,
      max_ratio: 1.22,
    };
    const poolSummary = {
      pool_generated: 1400,
      pool_valid: 1200,
      pool_scored: 1200,
      pool_selected: 20,
      pool_cache_hit: false,
      rounds_run: 1,
      stop_reason: 'firstroundonly',
      generation_mix: {
        median: 180,
        correlated: 480,
        scenario: 220,
        strategy: 200,
        shadow_refill: 120,
      },
      portfolio_style: 'wide_field_leverage',
      anchor_chalk_baseline: true,
      ownership_ladder: ladder,
    };
    const api = new StatApi({
      apiKey: 'test_key',
      baseUrl: 'https://example.test',
      fetch: (async (_input, init) => {
        sentBodies.push(JSON.parse(String(init?.body ?? '{}')));
        return new Response(
          JSON.stringify({
            slate: SLATE_VIEW,
            contest: CONTEST_VIEW,
            portfolio: {},
            lineups: [],
            player_pool: [],
            diagnostics: {
              pool_id: 'sk_shark_1',
              total_pool_lineups: 1200,
              active_pool_lineups: 1200,
              requested: 20,
              built: 20,
              sort_by: 'roi',
              max_overlap: 7,
              scenario_matched_draws: 500,
              total_draws: 500,
              draws: { building: 125, picking: 125, report: 250 },
              pick_ms: 4,
              eval_ms: 2,
              total_ms: 6,
              pool_summary: poolSummary,
            },
          }),
          { status: 200, headers: { 'content-type': 'application/json' } },
        );
      }) as typeof globalThis.fetch,
    });

    const buildReq: SimLineupsRequest = {
      lineup_count: 20,
      portfolio_style: 'wide_field_leverage',
      anchor_chalk_baseline: true,
    };
    const buildRes = await api.dfs.slates.simLineups(1126128, buildReq, { wait: true });
    expect(buildRes.diagnostics.pool_summary?.portfolio_style).toBe('wide_field_leverage');
    expect(buildRes.diagnostics.pool_summary?.anchor_chalk_baseline).toBe(true);
    expect(buildRes.diagnostics.pool_summary?.ownership_ladder?.p50_ratio).toBe(0.9);

    const selectReq: PortfolioSelectRequest = {
      pool_id: 'sk_shark_1',
      lineup_count: 20,
      portfolio_style: 'core_conviction',
      anchor_chalk_baseline: false,
    };
    const selectRes = await api.dfs.slates.simSelectPool(1126128, selectReq);
    expect(selectRes.diagnostics.pool_summary?.ownership_ladder?.slate_natural_mean_pct).toBe(120);

    expect(sentBodies[0]).toMatchObject({
      portfolio_style: 'wide_field_leverage',
      anchor_chalk_baseline: true,
    });
    expect(sentBodies[1]).toMatchObject({
      pool_id: 'sk_shark_1',
      portfolio_style: 'core_conviction',
      anchor_chalk_baseline: false,
    });
  });

  test('dfs.contests.strategiesList, dfs.slates.strategiesList, and dfs.contests.strategiesLeaderboard hit expected routes and parse typed payloads', async () => {
    const calls: Array<{ url: string; method: string }> = [];
    const api = new StatApi({
      apiKey: 'test-key',
      baseUrl: 'https://api.stat-api.test',
      fetch: (async (url: string | URL | Request, init?: RequestInit) => {
        const u = String(url);
        calls.push({ url: u, method: init?.method ?? 'GET' });
        if (u.includes('/strategies/leaderboard')) {
          return new Response(
            JSON.stringify({
              sport: 'nfl',
              format: 'classic',
              slate_scope: 'main',
              contest_group: 'flagship',
              contest_group_name: 'Flagship / Main GPP',
              cadence: 'weekly',
              season: 2026,
              window: 'season',
              granularity: 'period',
              sort_by: 'roi_pct',
              available_slate_scopes: [{ key: 'main', name: 'Main Slate', contests_settled: 66 }],
              available_contest_groups: [
                { key: 'flagship', name: 'Flagship / Main GPP', contests_settled: 11 },
              ],
              available_windows: ['latest', 'rolling_4w', 'season'],
              period_labels: ['W1', 'W2'],
              catalog_version: 'nfl-classic-experts-v2',
              updated_at: '2026-11-23T00:00:00Z',
              entries: [],
            }),
            { status: 200, headers: { 'content-type': 'application/json' } },
          );
        }
        return new Response(
          JSON.stringify({
            sport: 'nfl',
            format: 'classic',
            slate_id: 500,
            contest_profile: { regime: 'flagship_milly', regime_label: 'Flagship Milly GPP' },
            default_strategy: 'optimal',
            rank_metric: 'oos_ev',
            cadence: 'weekly',
            strategies: [],
          }),
          { status: 200, headers: { 'content-type': 'application/json' } },
        );
      }) as typeof globalThis.fetch,
    });

    const cList = await api.dfs.contests.strategiesList(1001, { sort_by: 'oos_ev' });
    expect(cList.default_strategy).toBe('optimal');
    const sList = await api.dfs.slates.strategiesList(500);
    expect(sList.slate_id).toBe(500);
    const lb = await api.dfs.contests.strategiesLeaderboard({
      sport: 'nfl',
      format: 'classic',
      slate_scope: 'main',
      contest_group: 'flagship',
      season: 2026,
      window: 'season',
      granularity: 'period',
      include_contests: true,
      sort_by: 'roi_pct',
    });
    expect(lb.cadence).toBe('weekly');
    expect(lb.slate_scope).toBe('main');
    expect(lb.contest_group).toBe('flagship');
    expect(
      calls.map((c) => `${c.method} ${new URL(c.url).pathname}${new URL(c.url).search}`),
    ).toEqual([
      'GET /api/v1/dfs/contests/1001/strategies/list?sort_by=oos_ev',
      'GET /api/v1/dfs/slates/500/strategies/list',
      'GET /api/v1/dfs/strategies/leaderboard?sport=nfl&format=classic&slate_scope=main&contest_group=flagship&season=2026&window=season&granularity=period&include_contests=true&sort_by=roi_pct',
    ]);
  });
});
