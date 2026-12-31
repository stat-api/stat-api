// =============================================================================
// dfs-bulk-exports — Typed client for the Async DFS Bulk Download Builder API
// =============================================================================

import {
  type FileResult,
  fetchFile,
  fetchJson,
  type ResolvedStatApiOptions,
  toQueryString,
} from './client.js';

export type BulkSport = 'nfl' | 'nba' | 'mlb' | 'nhl' | 'golf';
export type BulkOperator = 'draftkings' | 'fanduel';
export type BulkGameType = 'classic' | 'single_game';
export type BulkContestType = 'gpp' | 'cash';
export type CashSubtype = 'double_up' | 'fifty_fifty';
export type CompletenessMode = 'complete_only' | 'any_lineups' | 'all_listed';
export type TopNRankBy = 'prize_pool' | 'entry_count';
export type ExportFormat = 'csv' | 'jsonl' | 'parquet';
export type ExportLayout = 'combined' | 'per_entity';

export type BulkDataset =
  | 'player_pool'
  | 'payouts'
  | 'actual_ownership'
  | 'standings'
  | 'lineups'
  | 'slate_projections'
  | 'projected_ownership'
  | 'box_scores'
  | 'vegas_lines'
  | 'player_props'
  | 'injuries'
  | 'stacks';

export interface BulkExportSpec {
  sports?: BulkSport[];
  operators?: BulkOperator[];
  seasons?: number[];
  nfl_weeks?: string[];
  date_from?: string;
  date_to?: string;
  contest_ids?: string[];
  slate_ids?: number[];

  game_types?: BulkGameType[];
  main_slates_only?: boolean;

  contest_types?: BulkContestType[];
  cash_subtypes?: CashSubtype[];
  max_entries_per_user_min?: number;
  max_entries_per_user_max?: number;
  entry_fee_min_cents?: number;
  entry_fee_max_cents?: number;
  prize_pool_min_cents?: number;
  prize_pool_max_cents?: number;
  entry_count_min?: number;
  entry_count_max?: number;
  name_contains?: string;
  completeness?: CompletenessMode;
  top_n_per_slate?: number;
  top_n_rank_by?: TopNRankBy;

  datasets: BulkDataset[];
  enrich_lineups_with_stats?: boolean;
  include_league_player_ids?: boolean;
  format?: ExportFormat;
  layout?: ExportLayout;
}

export interface CompletenessBreakdown {
  complete_files: number;
  partial_or_sampled: number;
  without_lineups: number;
}

export interface CoverageBucket {
  sport: string;
  operator: string;
  year: number;
  slates: number;
  contests: number;
  complete_contests: number;
  lineups: number;
}

export interface DatasetEstimateItem {
  dataset: BulkDataset;
  key: string;
  scope: 'slate' | 'contest' | string;
  is_metered: boolean;
  implemented: boolean;
  estimated_rows: number;
  estimated_bytes: number;
}

export interface QuotaEstimate {
  includes_lineups: boolean;
  raw_lineups: number;
  grace_covered_lineups: number;
  grace_covered_contests: number;
  billable_records: number;
  records_left: number | null;
  active_jobs_reserved: number;
  effective_records_left: number | null;
  fits_in_quota: boolean;
  suggested_top_n: number | null;
}

export interface PreviewContestItem {
  contest_id: number;
  external_id: number;
  operator_external_id: string | null;
  sport: string;
  operator: string;
  date: string;
  slate_id: number;
  slate_name: string | null;
  game_type: string;
  main_slate: boolean;
  name: string;
  contest_type: string;
  entry_fee_cents: number;
  prize_pool_cents: number;
  entry_count: number;
  max_entries_per_user: number;
  file_lineups: number | null;
  complete_file: boolean;
  file_sampled: boolean;
  partial_lineups_count: number | null;
  grace_status: 'active' | 'partial' | 'billable' | 'not_metered' | string;
  grace_expires_at: string | null;
  billable_records: number;
}

export interface BulkExportEstimate {
  matched_slates: number;
  matched_contests: number;
  date_min: string | null;
  date_max: string | null;
  exceeds_job_limits: boolean;
  limit_warning: string | null;
  completeness: CompletenessBreakdown;
  by_sport_year: CoverageBucket[];
  datasets: DatasetEstimateItem[];
  quota: QuotaEstimate;
  estimated_bytes: number;
  estimated_parts: number;
  estimated_seconds: number;
  preview_capped: boolean;
  preview_contests: PreviewContestItem[];
  unresolved_contest_ids: string[];
  unresolved_slate_ids: number[];
}

export interface BulkExportFilePart {
  part_index: number;
  file_name: string;
  bytes_size: number;
  sha256_hex: string;
  entry_count: number;
  download_path: string;
}

export interface BulkExportJobResponse {
  id: string;
  status: 'queued' | 'running' | 'completed' | 'failed' | 'cancelled' | 'expired' | string;
  cancel_requested: boolean;
  format: ExportFormat | string;
  layout: ExportLayout | string;
  datasets: string[];
  matched_slates: number;
  matched_contests: number;
  processed_items: number;
  total_items: number;
  progress_pct: number;
  current_stage: string | null;
  raw_lineups: number;
  grace_lineups: number;
  reserved_records: number;
  charged_records: number;
  total_bytes: number;
  part_count: number;
  missing_count: number;
  error_message: string | null;
  created_at: string;
  started_at: string | null;
  completed_at: string | null;
  expires_at: string | null;
  spec: BulkExportSpec;
  files: BulkExportFilePart[];
}

export interface BulkExportJobListResponse {
  jobs: BulkExportJobResponse[];
  active_jobs: number;
  max_active_jobs: number;
}

export interface DownloadTicketResponse {
  download_url: string;
  file_name: string;
  bytes_size: number;
  expires_at: string;
}

export class DfsBulkExportsResource {
  constructor(private readonly opts: ResolvedStatApiOptions) {}

  /** Zero-cost pre-flight estimate, 60-day grace breakdown, and sample preview contests. */
  async estimate(
    spec: BulkExportSpec,
    options: { signal?: AbortSignal } = {},
  ): Promise<BulkExportEstimate> {
    return (
      await fetchJson<BulkExportEstimate>(this.opts, '/api/v1/dfs/bulk-exports/estimate', {
        method: 'POST',
        body: JSON.stringify(spec),
        signal: options.signal,
      })
    ).data;
  }

  /** Enqueue an async bulk archive build (Pro / Elite / DFS add-on). */
  async create(spec: BulkExportSpec): Promise<BulkExportJobResponse> {
    return (
      await fetchJson<BulkExportJobResponse>(this.opts, '/api/v1/dfs/bulk-exports', {
        method: 'POST',
        body: JSON.stringify(spec),
      })
    ).data;
  }

  /** List the caller's recent bulk export jobs (0 records). */
  async list(params?: { limit?: number }): Promise<BulkExportJobListResponse> {
    const qs = toQueryString(params as Record<string, unknown> | undefined);
    return (await fetchJson<BulkExportJobListResponse>(this.opts, `/api/v1/dfs/bulk-exports${qs}`))
      .data;
  }

  /** Fetch one job's live status, progress, and downloadable ZIP parts (0 records). */
  async get(jobId: string): Promise<BulkExportJobResponse> {
    return (
      await fetchJson<BulkExportJobResponse>(
        this.opts,
        `/api/v1/dfs/bulk-exports/${encodeURIComponent(jobId)}`,
      )
    ).data;
  }

  /** Cancel a queued or running job and refund reserved records. */
  async cancel(jobId: string): Promise<BulkExportJobResponse> {
    return (
      await fetchJson<BulkExportJobResponse>(
        this.opts,
        `/api/v1/dfs/bulk-exports/${encodeURIComponent(jobId)}/cancel`,
        { method: 'POST' },
      )
    ).data;
  }

  /** Mint a 5-minute HMAC download ticket for browser-native resumable ZIP download. */
  async mintDownloadTicket(jobId: string, part: number): Promise<DownloadTicketResponse> {
    return (
      await fetchJson<DownloadTicketResponse>(
        this.opts,
        `/api/v1/dfs/bulk-exports/${encodeURIComponent(jobId)}/files/${part}/ticket`,
        { method: 'POST' },
      )
    ).data;
  }

  /** Stream a finalized ZIP part directly via authenticated API call. */
  async downloadPart(jobId: string, part: number): Promise<FileResult> {
    return fetchFile(
      this.opts,
      `/api/v1/dfs/bulk-exports/${encodeURIComponent(jobId)}/files/${part}`,
    );
  }

  /** Build the absolute download URL from a minted ticket for browser `<a download>` triggers. */
  resolveDownloadUrl(ticket: DownloadTicketResponse): string {
    if (ticket.download_url.startsWith('http://') || ticket.download_url.startsWith('https://')) {
      return ticket.download_url;
    }
    return `${this.opts.baseUrl}${ticket.download_url}`;
  }
}
