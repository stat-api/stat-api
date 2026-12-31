# stat-api cookbook

Runnable examples for the [stat-api](https://stat-api.com) SDKs in 4 languages.

> 100% generated from the stat-api schema — do not hand-edit any file in this
> repository. Version 0.4.0.

Each example is emitted in every language against the same published SDK
surface, so the code you read is the code the SDK actually exposes. Pick your
language directory for install + run instructions.

Part of the [stat-api monorepo](https://github.com/stat-api/stat-api) — this cookbook lives under
`cookbook/`.

## SIM & Optimizer Tracks

Production-ready, byte-identical cross-language workflows across NBA/NFL game simulators, Fast Optimizer, and Monte Carlo SIM Lineup generation:

### End-to-End DFS Workflows (Ownership + SIM + Post-Contest Review)

The top 90% real-world DFS pipelines — pre-lock ownership leverage boards, contest payout targeting, play-by-play SIM shootout stacking, late-news CSV swaps, projected vs actual ownership audits, and winning lineup shark reviews.

| Recipe | TypeScript | Python | Go | Java |
| --- | --- | --- | --- | --- |
| `dfs-ownership-leverage-board` — Build a Pre-Lock Ownership Leverage Board | [TypeScript](typescript/src/dfs-ownership-leverage-board.ts) | [Python](python/dfs_ownership_leverage_board.py) | [Go](go/dfs-ownership-leverage-board/main.go) | [Java](java/src/main/java/com/statapi/cookbook/DfsOwnershipLeverageBoard.java) |
| `dfs-contest-payout-to-lineups` — Target a Flagship Contest's Payouts & Build Contrarian Lineups | [TypeScript](typescript/src/dfs-contest-payout-to-lineups.ts) | [Python](python/dfs_contest_payout_to_lineups.py) | [Go](go/dfs-contest-payout-to-lineups/main.go) | [Java](java/src/main/java/com/statapi/cookbook/DfsContestPayoutToLineups.java) |
| `dfs-game-sim-to-stacked-lineups` — Use Game Simulations to Find a Shootout & Stack It | [TypeScript](typescript/src/dfs-game-sim-to-stacked-lineups.ts) | [Python](python/dfs_game_sim_to_stacked_lineups.py) | [Go](go/dfs-game-sim-to-stacked-lineups/main.go) | [Java](java/src/main/java/com/statapi/cookbook/DfsGameSimToStackedLineups.java) |
| `dfs-late-news-refresh-swap` — Refresh Projections on Late News & Late-Swap Entries CSV | [TypeScript](typescript/src/dfs-late-news-refresh-swap.ts) | [Python](python/dfs_late_news_refresh_swap.py) | [Go](go/dfs-late-news-refresh-swap/main.go) | [Java](java/src/main/java/com/statapi/cookbook/DfsLateNewsRefreshSwap.java) |
| `dfs-projected-vs-actual-ownership` — Audit Projected vs Actual Contest Ownership | [TypeScript](typescript/src/dfs-projected-vs-actual-ownership.ts) | [Python](python/dfs_projected_vs_actual_ownership.py) | [Go](go/dfs-projected-vs-actual-ownership/main.go) | [Java](java/src/main/java/com/statapi/cookbook/DfsProjectedVsActualOwnership.java) |
| `dfs-winning-lineup-shark-review` — Reverse-Engineer Winning Lineups & Scout Sharks | [TypeScript](typescript/src/dfs-winning-lineup-shark-review.ts) | [Python](python/dfs_winning_lineup_shark_review.py) | [Go](go/dfs-winning-lineup-shark-review/main.go) | [Java](java/src/main/java/com/statapi/cookbook/DfsWinningLineupSharkReview.java) |

### NFL Play-by-Play SIM

Full-game NFL Monte Carlo drive & play simulation — summary metrics, 30-bin bell curves, 6 archetype scoreboxes, play-by-play tracing, and CRN what-if overrides.

| Recipe | TypeScript | Python | Go | Java |
| --- | --- | --- | --- | --- |
| `nfl-sim-summary` — Run your first NFL game simulation | [TypeScript](typescript/src/nfl-sim-summary.ts) | [Python](python/nfl_sim_summary.py) | [Go](go/nfl-sim-summary/main.go) | [Java](java/src/main/java/com/statapi/cookbook/NFLSimSummary.java) |
| `nfl-sim-distributions` — See the whole range of outcomes | [TypeScript](typescript/src/nfl-sim-distributions.ts) | [Python](python/nfl_sim_distributions.py) | [Go](go/nfl-sim-distributions/main.go) | [Java](java/src/main/java/com/statapi/cookbook/NFLSimDistributions.java) |
| `nfl-sim-scorebox` — Meet six typical games | [TypeScript](typescript/src/nfl-sim-scorebox.ts) | [Python](python/nfl_sim_scorebox.py) | [Go](go/nfl-sim-scorebox/main.go) | [Java](java/src/main/java/com/statapi/cookbook/NFLSimScorebox.java) |
| `nfl-sim-trace` — Replay one simulated game | [TypeScript](typescript/src/nfl-sim-trace.ts) | [Python](python/nfl_sim_trace.py) | [Go](go/nfl-sim-trace/main.go) | [Java](java/src/main/java/com/statapi/cookbook/NFLSimTrace.java) |
| `nfl-sim-overrides` — Ask a what-if question | [TypeScript](typescript/src/nfl-sim-overrides.ts) | [Python](python/nfl_sim_overrides.py) | [Go](go/nfl-sim-overrides/main.go) | [Java](java/src/main/java/com/statapi/cookbook/NFLSimOverrides.java) |

### NBA Possession-by-Possession SIM

Full-game NBA lineup-rotation and possession simulation — free game discovery, game & player summary projections, empirical bell curves, and CRN spread sensitivity overrides.

| Recipe | TypeScript | Python | Go | Java |
| --- | --- | --- | --- | --- |
| `nba-game-sim-summary` — Run an NBA possession simulation summary | [TypeScript](typescript/src/nba-game-sim-summary.ts) | [Python](python/nba_game_sim_summary.py) | [Go](go/nba-game-sim-summary/main.go) | [Java](java/src/main/java/com/statapi/cookbook/NbaGameSimSummary.java) |
| `nba-game-sim-distributions` — Extract NBA empirical bell curves and quantiles | [TypeScript](typescript/src/nba-game-sim-distributions.ts) | [Python](python/nba_game_sim_distributions.py) | [Go](go/nba-game-sim-distributions/main.go) | [Java](java/src/main/java/com/statapi/cookbook/NbaGameSimDistributions.java) |
| `nba-game-sim-overrides` — Compare NBA Common Random Numbers spread overrides | [TypeScript](typescript/src/nba-game-sim-overrides.ts) | [Python](python/nba_game_sim_overrides.py) | [Go](go/nba-game-sim-overrides/main.go) | [Java](java/src/main/java/com/statapi/cookbook/NbaGameSimOverrides.java) |

### DFS Fast Lineup Optimizer & Late Swapper (mode="optimizer")

Sub-second deterministic MILP lineup construction & projection late swapping via POST /optimizer/lineups with mode="optimizer" — Classic portfolios, exposure caps/locks, correlated multi-team stacks, all three player_groups idioms, caller projections, curated liked pools, Showdown CPT mode, direct CSV export, and JSON/CSV contest late swaps.

| Recipe | TypeScript | Python | Go | Java |
| --- | --- | --- | --- | --- |
| `dfs-optimizer-classic` — Build a diversified NFL Classic DFS lineup portfolio | [TypeScript](typescript/src/dfs-optimizer-classic.ts) | [Python](python/dfs_optimizer_classic.py) | [Go](go/dfs-optimizer-classic/main.go) | [Java](java/src/main/java/com/statapi/cookbook/DfsOptimizerClassic.java) |
| `dfs-optimizer-exposures-locks` — Control player exposures, locks, excludes, and diversity weight | [TypeScript](typescript/src/dfs-optimizer-exposures-locks.ts) | [Python](python/dfs_optimizer_exposures_locks.py) | [Go](go/dfs-optimizer-exposures-locks/main.go) | [Java](java/src/main/java/com/statapi/cookbook/DfsOptimizerExposuresLocks.java) |
| `dfs-optimizer-stacks-groups` — Enforce correlated QB stacks, bring-backs, and player groups | [TypeScript](typescript/src/dfs-optimizer-stacks-groups.ts) | [Python](python/dfs_optimizer_stacks_groups.py) | [Go](go/dfs-optimizer-stacks-groups/main.go) | [Java](java/src/main/java/com/statapi/cookbook/DfsOptimizerStacksGroups.java) |
| `dfs-optimizer-advanced-groups` — Apply mutual-exclusion, membership pool, and capped atomic player groups | [TypeScript](typescript/src/dfs-optimizer-advanced-groups.ts) | [Python](python/dfs_optimizer_advanced_groups.py) | [Go](go/dfs-optimizer-advanced-groups/main.go) | [Java](java/src/main/java/com/statapi/cookbook/DfsOptimizerAdvancedGroups.java) |
| `dfs-optimizer-multi-stacks` — Enforce targeted multi-team stacks with filtered bring-backs | [TypeScript](typescript/src/dfs-optimizer-multi-stacks.ts) | [Python](python/dfs_optimizer_multi_stacks.py) | [Go](go/dfs-optimizer-multi-stacks/main.go) | [Java](java/src/main/java/com/statapi/cookbook/DfsOptimizerMultiStacks.java) |
| `dfs-optimizer-custom-projections` — Bring your own player projections and exposure overrides | [TypeScript](typescript/src/dfs-optimizer-custom-projections.ts) | [Python](python/dfs_optimizer_custom_projections.py) | [Go](go/dfs-optimizer-custom-projections/main.go) | [Java](java/src/main/java/com/statapi/cookbook/DfsOptimizerCustomProjections.java) |
| `dfs-optimizer-liked-pool-rules` — Restrict builds to a curated liked-players pool with FLEX and team rules | [TypeScript](typescript/src/dfs-optimizer-liked-pool-rules.ts) | [Python](python/dfs_optimizer_liked_pool_rules.py) | [Go](go/dfs-optimizer-liked-pool-rules/main.go) | [Java](java/src/main/java/com/statapi/cookbook/DfsOptimizerLikedPoolRules.java) |
| `dfs-optimizer-showdown-captain` — Build NFL Showdown CPT/FLEX lineups with salary leave and seat controls | [TypeScript](typescript/src/dfs-optimizer-showdown-captain.ts) | [Python](python/dfs_optimizer_showdown_captain.py) | [Go](go/dfs-optimizer-showdown-captain/main.go) | [Java](java/src/main/java/com/statapi/cookbook/DfsOptimizerShowdownCaptain.java) |
| `dfs-optimizer-nba-csv` — Export NBA Classic DFS lineups as ready-to-upload CSV | [TypeScript](typescript/src/dfs-optimizer-nba-csv.ts) | [Python](python/dfs_optimizer_nba_csv.py) | [Go](go/dfs-optimizer-nba-csv/main.go) | [Java](java/src/main/java/com/statapi/cookbook/DfsOptimizerNbaCsv.java) |
| `dfs-optimizer-late-swap` — Late-swap unlocked slots on active contest entries | [TypeScript](typescript/src/dfs-optimizer-late-swap.ts) | [Python](python/dfs_optimizer_late_swap.py) | [Go](go/dfs-optimizer-late-swap/main.go) | [Java](java/src/main/java/com/statapi/cookbook/DfsOptimizerLateSwap.java) |
| `dfs-optimizer-csv-late-swap` — Late-swap a DraftKings Contest Entries CSV with live actual points | [TypeScript](typescript/src/dfs-optimizer-csv-late-swap.ts) | [Python](python/dfs_optimizer_csv_late_swap.py) | [Go](go/dfs-optimizer-csv-late-swap/main.go) | [Java](java/src/main/java/com/statapi/cookbook/DfsOptimizerCsvLateSwap.java) |

### DFS SIM Lineups, Scenarios, Pool Re-Select & Async Jobs

Zero-param optimal SIM (default mode="sim" + strategy="optimal") with game scenarios[] and live NFL/NBA correlations, contest-aware Monte Carlo GPP lineup generation, <50ms pool_id re-selection with Pareto frontiers, unified GET /api/v1/dfs/jobs/{job_id} polling, and NBA contest simulation.

| Recipe | TypeScript | Python | Go | Java |
| --- | --- | --- | --- | --- |
| `dfs-lineup-sim-auto-optimal` — Generate 20 Optimal GPP Lineups (Zero Config) | [TypeScript](typescript/src/dfs-lineup-sim-auto-optimal.ts) | [Python](python/dfs_lineup_sim_auto_optimal.py) | [Go](go/dfs-lineup-sim-auto-optimal/main.go) | [Java](java/src/main/java/com/statapi/cookbook/DfsLineupSimAutoOptimal.java) |
| `dfs-lineup-sim-custom-scenarios` — Reweight game scenarios and add custom shootout branches | [TypeScript](typescript/src/dfs-lineup-sim-custom-scenarios.ts) | [Python](python/dfs_lineup_sim_custom_scenarios.py) | [Go](go/dfs-lineup-sim-custom-scenarios/main.go) | [Java](java/src/main/java/com/statapi/cookbook/DfsLineupSimCustomScenarios.java) |
| `dfs-lineup-sim-gpp-build` — Generate EV-maximized NFL GPP lineups with Prefer: wait | [TypeScript](typescript/src/dfs-lineup-sim-gpp-build.ts) | [Python](python/dfs_lineup_sim_gpp_build.py) | [Go](go/dfs-lineup-sim-gpp-build/main.go) | [Java](java/src/main/java/com/statapi/cookbook/DfsLineupSimGppBuild.java) |
| `dfs-lineup-sim-pool-reselect` — Re-select SIM portfolios in <50ms via cached pool_id | [TypeScript](typescript/src/dfs-lineup-sim-pool-reselect.ts) | [Python](python/dfs_lineup_sim_pool_reselect.py) | [Go](go/dfs-lineup-sim-pool-reselect/main.go) | [Java](java/src/main/java/com/statapi/cookbook/DfsLineupSimPoolReselect.java) |
| `dfs-lineup-sim-async-job` — Queue an async 202 SIM job and poll until completion | [TypeScript](typescript/src/dfs-lineup-sim-async-job.ts) | [Python](python/dfs_lineup_sim_async_job.py) | [Go](go/dfs-lineup-sim-async-job/main.go) | [Java](java/src/main/java/com/statapi/cookbook/DfsLineupSimAsyncJob.java) |
| `dfs-lineup-sim-nba-build` — Generate EV-optimized NBA Classic GPP lineups | [TypeScript](typescript/src/dfs-lineup-sim-nba-build.ts) | [Python](python/dfs_lineup_sim_nba_build.py) | [Go](go/dfs-lineup-sim-nba-build/main.go) | [Java](java/src/main/java/com/statapi/cookbook/DfsLineupSimNbaBuild.java) |

## NFL sim tutorial (beta)

The recipes below teach the NFL play-by-play simulator, one call at a time. Each recipe runs on the free game and prints real output. Each recipe is one program in TypeScript, Python, Go and Java, and the four programs print the same lines.

Start with [the tutorial](nfl-sim/README.md).

| # | Recipe | Calls | TypeScript | Python | Go | Java |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Run your first NFL game simulation | `weeks`, `run` | [src](typescript/src/nfl-sim-summary.ts) | [src](python/nfl_sim_summary.py) | [src](go/nfl-sim-summary/main.go) | [src](java/src/main/java/com/statapi/cookbook/NFLSimSummary.java) |
| 2 | See the whole range of outcomes | `weeks`, `run` | [src](typescript/src/nfl-sim-distributions.ts) | [src](python/nfl_sim_distributions.py) | [src](go/nfl-sim-distributions/main.go) | [src](java/src/main/java/com/statapi/cookbook/NFLSimDistributions.java) |
| 3 | Meet six typical games | `weeks`, `run` | [src](typescript/src/nfl-sim-scorebox.ts) | [src](python/nfl_sim_scorebox.py) | [src](go/nfl-sim-scorebox/main.go) | [src](java/src/main/java/com/statapi/cookbook/NFLSimScorebox.java) |
| 4 | Replay one simulated game | `weeks`, `run` | [src](typescript/src/nfl-sim-trace.ts) | [src](python/nfl_sim_trace.py) | [src](go/nfl-sim-trace/main.go) | [src](java/src/main/java/com/statapi/cookbook/NFLSimTrace.java) |
| 5 | Ask a what-if question | `weeks`, `run` | [src](typescript/src/nfl-sim-overrides.ts) | [src](python/nfl_sim_overrides.py) | [src](go/nfl-sim-overrides/main.go) | [src](java/src/main/java/com/statapi/cookbook/NFLSimOverrides.java) |

## Showcase — data nobody else has

Examples built on data you can only get here — DFS salaries and derived
rolling windows — each linked in every language.

| Example | What it does | TypeScript | Python | Go | Java |
| --- | --- | --- | --- | --- | --- |
| `dfs-slate-to-salaries` | A DFS slate resolved to player salaries through its required filter sets. | [TypeScript](typescript/src/dfs-slate-to-salaries.ts) | [Python](python/dfs_slate_to_salaries.py) | [Go](go/dfs-slate-to-salaries/main.go) | [Java](java/src/main/java/com/statapi/cookbook/DfsSlateToSalaries.java) |
| `nba-rolling-averages` | Rolling windows computed over a player's game log. | [TypeScript](typescript/src/nba-rolling-averages.ts) | [Python](python/nba_rolling_averages.py) | [Go](go/nba-rolling-averages/main.go) | [Java](java/src/main/java/com/statapi/cookbook/NbaRollingAverages.java) |

## Tier 1 — first steps

| Example | TypeScript | Python | Go | Java |
| --- | --- | --- | --- | --- |
| `dfs-main-slate` — Find the main slate for a day | [src](typescript/src/dfs-main-slate.ts) | [src](python/dfs_main_slate.py) | [src](go/dfs-main-slate/main.go) | [src](java/src/main/java/com/statapi/cookbook/DfsMainSlate.java) |
| `dfs-ownership-leverage-board` — Build a Pre-Lock Ownership Leverage Board | [src](typescript/src/dfs-ownership-leverage-board.ts) | [src](python/dfs_ownership_leverage_board.py) | [src](go/dfs-ownership-leverage-board/main.go) | [src](java/src/main/java/com/statapi/cookbook/DfsOwnershipLeverageBoard.java) |
| `dfs-salary-board` — Read a slate's salaries | [src](typescript/src/dfs-salary-board.ts) | [src](python/dfs_salary_board.py) | [src](go/dfs-salary-board/main.go) | [src](java/src/main/java/com/statapi/cookbook/DfsSalaryBoard.java) |
| `mlb-filtering-basics` — Filter MLB games by season | [src](typescript/src/mlb-filtering-basics.ts) | [src](python/mlb_filtering_basics.py) | [src](go/mlb-filtering-basics/main.go) | [src](java/src/main/java/com/statapi/cookbook/MlbFilteringBasics.java) |
| `mlb-hello-stat-api` — Hello, MLB | [src](typescript/src/mlb-hello-stat-api.ts) | [src](python/mlb_hello_stat_api.py) | [src](go/mlb-hello-stat-api/main.go) | [src](java/src/main/java/com/statapi/cookbook/MlbHelloStatApi.java) |
| `mlb-pagination-auto` — Auto-paginate every MLB team | [src](typescript/src/mlb-pagination-auto.ts) | [src](python/mlb_pagination_auto.py) | [src](go/mlb-pagination-auto/main.go) | [src](java/src/main/java/com/statapi/cookbook/MlbPaginationAuto.java) |
| `nba-filtering-basics` — Filter NBA games by season | [src](typescript/src/nba-filtering-basics.ts) | [src](python/nba_filtering_basics.py) | [src](go/nba-filtering-basics/main.go) | [src](java/src/main/java/com/statapi/cookbook/NbaFilteringBasics.java) |
| `nba-get-by-id` — Fetch one NBA team by id | [src](typescript/src/nba-get-by-id.ts) | [src](python/nba_get_by_id.py) | [src](go/nba-get-by-id/main.go) | [src](java/src/main/java/com/statapi/cookbook/NbaGetById.java) |
| `nba-hello-stat-api` — Hello, NBA | [src](typescript/src/nba-hello-stat-api.ts) | [src](python/nba_hello_stat_api.py) | [src](go/nba-hello-stat-api/main.go) | [src](java/src/main/java/com/statapi/cookbook/NbaHelloStatApi.java) |
| `nba-pagination-auto` — Auto-paginate every NBA team | [src](typescript/src/nba-pagination-auto.ts) | [src](python/nba_pagination_auto.py) | [src](go/nba-pagination-auto/main.go) | [src](java/src/main/java/com/statapi/cookbook/NbaPaginationAuto.java) |
| `nfl-filtering-basics` — Filter NFL games by season | [src](typescript/src/nfl-filtering-basics.ts) | [src](python/nfl_filtering_basics.py) | [src](go/nfl-filtering-basics/main.go) | [src](java/src/main/java/com/statapi/cookbook/NflFilteringBasics.java) |
| `nfl-hello-stat-api` — Hello, NFL | [src](typescript/src/nfl-hello-stat-api.ts) | [src](python/nfl_hello_stat_api.py) | [src](go/nfl-hello-stat-api/main.go) | [src](java/src/main/java/com/statapi/cookbook/NflHelloStatApi.java) |
| `nfl-pagination-auto` — Auto-paginate every NFL team | [src](typescript/src/nfl-pagination-auto.ts) | [src](python/nfl_pagination_auto.py) | [src](go/nfl-pagination-auto/main.go) | [src](java/src/main/java/com/statapi/cookbook/NflPaginationAuto.java) |
| `nhl-filtering-basics` — Filter NHL games by season | [src](typescript/src/nhl-filtering-basics.ts) | [src](python/nhl_filtering_basics.py) | [src](go/nhl-filtering-basics/main.go) | [src](java/src/main/java/com/statapi/cookbook/NhlFilteringBasics.java) |
| `nhl-hello-stat-api` — Hello, NHL | [src](typescript/src/nhl-hello-stat-api.ts) | [src](python/nhl_hello_stat_api.py) | [src](go/nhl-hello-stat-api/main.go) | [src](java/src/main/java/com/statapi/cookbook/NhlHelloStatApi.java) |
| `nhl-pagination-auto` — Auto-paginate every NHL team | [src](typescript/src/nhl-pagination-auto.ts) | [src](python/nhl_pagination_auto.py) | [src](go/nhl-pagination-auto/main.go) | [src](java/src/main/java/com/statapi/cookbook/NhlPaginationAuto.java) |

## Tier 2 — pagination & errors

| Example | TypeScript | Python | Go | Java |
| --- | --- | --- | --- | --- |
| `dfs-contest-payout-to-lineups` — Target a Flagship Contest's Payouts & Build Contrarian Lineups | [src](typescript/src/dfs-contest-payout-to-lineups.ts) | [src](python/dfs_contest_payout_to_lineups.py) | [src](go/dfs-contest-payout-to-lineups/main.go) | [src](java/src/main/java/com/statapi/cookbook/DfsContestPayoutToLineups.java) |
| `dfs-late-news-refresh-swap` — Refresh Projections on Late News & Late-Swap Entries CSV | [src](typescript/src/dfs-late-news-refresh-swap.ts) | [src](python/dfs_late_news_refresh_swap.py) | [src](go/dfs-late-news-refresh-swap/main.go) | [src](java/src/main/java/com/statapi/cookbook/DfsLateNewsRefreshSwap.java) |
| `dfs-projected-vs-actual-ownership` — Audit Projected vs Actual Contest Ownership | [src](typescript/src/dfs-projected-vs-actual-ownership.ts) | [src](python/dfs_projected_vs_actual_ownership.py) | [src](go/dfs-projected-vs-actual-ownership/main.go) | [src](java/src/main/java/com/statapi/cookbook/DfsProjectedVsActualOwnership.java) |
| `dfs-scoring-breakdown` — See where a player's fantasy points came from | [src](typescript/src/dfs-scoring-breakdown.ts) | [src](python/dfs_scoring_breakdown.py) | [src](go/dfs-scoring-breakdown/main.go) | [src](java/src/main/java/com/statapi/cookbook/DfsScoringBreakdown.java) |
| `dfs-slate-scorers` — See who actually scored on a slate | [src](typescript/src/dfs-slate-scorers.ts) | [src](python/dfs_slate_scorers.py) | [src](go/dfs-slate-scorers/main.go) | [src](java/src/main/java/com/statapi/cookbook/DfsSlateScorers.java) |
| `dfs-winning-lineup-shark-review` — Reverse-Engineer Winning Lineups & Scout Sharks | [src](typescript/src/dfs-winning-lineup-shark-review.ts) | [src](python/dfs_winning_lineup_shark_review.py) | [src](go/dfs-winning-lineup-shark-review/main.go) | [src](java/src/main/java/com/statapi/cookbook/DfsWinningLineupSharkReview.java) |
| `nba-error-handling` — Handle errors by type | [src](typescript/src/nba-error-handling.ts) | [src](python/nba_error_handling.py) | [src](go/nba-error-handling/main.go) | [src](java/src/main/java/com/statapi/cookbook/NbaErrorHandling.java) |
| `nba-game-sim-distributions` — Extract NBA empirical bell curves and quantiles | [src](typescript/src/nba-game-sim-distributions.ts) | [src](python/nba_game_sim_distributions.py) | [src](go/nba-game-sim-distributions/main.go) | [src](java/src/main/java/com/statapi/cookbook/NbaGameSimDistributions.java) |
| `nba-game-sim-overrides` — Compare NBA Common Random Numbers spread overrides | [src](typescript/src/nba-game-sim-overrides.ts) | [src](python/nba_game_sim_overrides.py) | [src](go/nba-game-sim-overrides/main.go) | [src](java/src/main/java/com/statapi/cookbook/NbaGameSimOverrides.java) |
| `nba-game-sim-summary` — Run an NBA possession simulation summary | [src](typescript/src/nba-game-sim-summary.ts) | [src](python/nba_game_sim_summary.py) | [src](go/nba-game-sim-summary/main.go) | [src](java/src/main/java/com/statapi/cookbook/NbaGameSimSummary.java) |
| `nba-pagination-manual` — Paginate by hand with from_id | [src](typescript/src/nba-pagination-manual.ts) | [src](python/nba_pagination_manual.py) | [src](go/nba-pagination-manual/main.go) | [src](java/src/main/java/com/statapi/cookbook/NbaPaginationManual.java) |
| `nba-quota-headers` — Read your quota off a response | [src](typescript/src/nba-quota-headers.ts) | [src](python/nba_quota_headers.py) | [src](go/nba-quota-headers/main.go) | [src](java/src/main/java/com/statapi/cookbook/NbaQuotaHeaders.java) |

## Tier 3 — worked examples

| Example | TypeScript | Python | Go | Java |
| --- | --- | --- | --- | --- |
| `dfs-game-sim-to-stacked-lineups` — Use Game Simulations to Find a Shootout & Stack It | [src](typescript/src/dfs-game-sim-to-stacked-lineups.ts) | [src](python/dfs_game_sim_to_stacked_lineups.py) | [src](go/dfs-game-sim-to-stacked-lineups/main.go) | [src](java/src/main/java/com/statapi/cookbook/DfsGameSimToStackedLineups.java) |
| `dfs-optimizer-advanced-groups` — Apply mutual-exclusion, membership pool, and capped atomic player groups | [src](typescript/src/dfs-optimizer-advanced-groups.ts) | [src](python/dfs_optimizer_advanced_groups.py) | [src](go/dfs-optimizer-advanced-groups/main.go) | [src](java/src/main/java/com/statapi/cookbook/DfsOptimizerAdvancedGroups.java) |
| `dfs-optimizer-classic` — Build a diversified NFL Classic DFS lineup portfolio | [src](typescript/src/dfs-optimizer-classic.ts) | [src](python/dfs_optimizer_classic.py) | [src](go/dfs-optimizer-classic/main.go) | [src](java/src/main/java/com/statapi/cookbook/DfsOptimizerClassic.java) |
| `dfs-optimizer-csv-late-swap` — Late-swap a DraftKings Contest Entries CSV with live actual points | [src](typescript/src/dfs-optimizer-csv-late-swap.ts) | [src](python/dfs_optimizer_csv_late_swap.py) | [src](go/dfs-optimizer-csv-late-swap/main.go) | [src](java/src/main/java/com/statapi/cookbook/DfsOptimizerCsvLateSwap.java) |
| `dfs-optimizer-custom-projections` — Bring your own player projections and exposure overrides | [src](typescript/src/dfs-optimizer-custom-projections.ts) | [src](python/dfs_optimizer_custom_projections.py) | [src](go/dfs-optimizer-custom-projections/main.go) | [src](java/src/main/java/com/statapi/cookbook/DfsOptimizerCustomProjections.java) |
| `dfs-optimizer-exposures-locks` — Control player exposures, locks, excludes, and diversity weight | [src](typescript/src/dfs-optimizer-exposures-locks.ts) | [src](python/dfs_optimizer_exposures_locks.py) | [src](go/dfs-optimizer-exposures-locks/main.go) | [src](java/src/main/java/com/statapi/cookbook/DfsOptimizerExposuresLocks.java) |
| `dfs-optimizer-late-swap` — Late-swap unlocked slots on active contest entries | [src](typescript/src/dfs-optimizer-late-swap.ts) | [src](python/dfs_optimizer_late_swap.py) | [src](go/dfs-optimizer-late-swap/main.go) | [src](java/src/main/java/com/statapi/cookbook/DfsOptimizerLateSwap.java) |
| `dfs-optimizer-liked-pool-rules` — Restrict builds to a curated liked-players pool with FLEX and team rules | [src](typescript/src/dfs-optimizer-liked-pool-rules.ts) | [src](python/dfs_optimizer_liked_pool_rules.py) | [src](go/dfs-optimizer-liked-pool-rules/main.go) | [src](java/src/main/java/com/statapi/cookbook/DfsOptimizerLikedPoolRules.java) |
| `dfs-optimizer-multi-stacks` — Enforce targeted multi-team stacks with filtered bring-backs | [src](typescript/src/dfs-optimizer-multi-stacks.ts) | [src](python/dfs_optimizer_multi_stacks.py) | [src](go/dfs-optimizer-multi-stacks/main.go) | [src](java/src/main/java/com/statapi/cookbook/DfsOptimizerMultiStacks.java) |
| `dfs-optimizer-nba-csv` — Export NBA Classic DFS lineups as ready-to-upload CSV | [src](typescript/src/dfs-optimizer-nba-csv.ts) | [src](python/dfs_optimizer_nba_csv.py) | [src](go/dfs-optimizer-nba-csv/main.go) | [src](java/src/main/java/com/statapi/cookbook/DfsOptimizerNbaCsv.java) |
| `dfs-optimizer-showdown-captain` — Build NFL Showdown CPT/FLEX lineups with salary leave and seat controls | [src](typescript/src/dfs-optimizer-showdown-captain.ts) | [src](python/dfs_optimizer_showdown_captain.py) | [src](go/dfs-optimizer-showdown-captain/main.go) | [src](java/src/main/java/com/statapi/cookbook/DfsOptimizerShowdownCaptain.java) |
| `dfs-optimizer-stacks-groups` — Enforce correlated QB stacks, bring-backs, and player groups | [src](typescript/src/dfs-optimizer-stacks-groups.ts) | [src](python/dfs_optimizer_stacks_groups.py) | [src](go/dfs-optimizer-stacks-groups/main.go) | [src](java/src/main/java/com/statapi/cookbook/DfsOptimizerStacksGroups.java) |
| `dfs-shootout-games` — Find the highest-scoring games on a slate | [src](typescript/src/dfs-shootout-games.ts) | [src](python/dfs_shootout_games.py) | [src](go/dfs-shootout-games/main.go) | [src](java/src/main/java/com/statapi/cookbook/DfsShootoutGames.java) |
| `dfs-team-stacks` — Rank teams for a stack | [src](typescript/src/dfs-team-stacks.ts) | [src](python/dfs_team_stacks.py) | [src](go/dfs-team-stacks/main.go) | [src](java/src/main/java/com/statapi/cookbook/DfsTeamStacks.java) |
| `mlb-box-score` — Build an MLB box score | [src](typescript/src/mlb-box-score.ts) | [src](python/mlb_box_score.py) | [src](go/mlb-box-score/main.go) | [src](java/src/main/java/com/statapi/cookbook/MlbBoxScore.java) |
| `mlb-roster` — List a MLB team's roster | [src](typescript/src/mlb-roster.ts) | [src](python/mlb_roster.py) | [src](go/mlb-roster/main.go) | [src](java/src/main/java/com/statapi/cookbook/MlbRoster.java) |
| `mlb-season-leaders` — Rank MLB season leaders | [src](typescript/src/mlb-season-leaders.ts) | [src](python/mlb_season_leaders.py) | [src](go/mlb-season-leaders/main.go) | [src](java/src/main/java/com/statapi/cookbook/MlbSeasonLeaders.java) |
| `mlb-team-standings` — Build the MLB standings | [src](typescript/src/mlb-team-standings.ts) | [src](python/mlb_team_standings.py) | [src](go/mlb-team-standings/main.go) | [src](java/src/main/java/com/statapi/cookbook/MlbTeamStandings.java) |
| `nba-box-score` — Build an NBA box score | [src](typescript/src/nba-box-score.ts) | [src](python/nba_box_score.py) | [src](go/nba-box-score/main.go) | [src](java/src/main/java/com/statapi/cookbook/NbaBoxScore.java) |
| `nba-player-game-log` — Read an NBA player's game log | [src](typescript/src/nba-player-game-log.ts) | [src](python/nba_player_game_log.py) | [src](go/nba-player-game-log/main.go) | [src](java/src/main/java/com/statapi/cookbook/NbaPlayerGameLog.java) |
| `nba-season-leaders` — Rank NBA season leaders | [src](typescript/src/nba-season-leaders.ts) | [src](python/nba_season_leaders.py) | [src](go/nba-season-leaders/main.go) | [src](java/src/main/java/com/statapi/cookbook/NbaSeasonLeaders.java) |
| `nba-team-standings` — Build the NBA standings | [src](typescript/src/nba-team-standings.ts) | [src](python/nba_team_standings.py) | [src](go/nba-team-standings/main.go) | [src](java/src/main/java/com/statapi/cookbook/NbaTeamStandings.java) |
| `nfl-box-score` — Build an NFL box score | [src](typescript/src/nfl-box-score.ts) | [src](python/nfl_box_score.py) | [src](go/nfl-box-score/main.go) | [src](java/src/main/java/com/statapi/cookbook/NflBoxScore.java) |
| `nfl-player-game-log` — Read an NFL player's game log | [src](typescript/src/nfl-player-game-log.ts) | [src](python/nfl_player_game_log.py) | [src](go/nfl-player-game-log/main.go) | [src](java/src/main/java/com/statapi/cookbook/NflPlayerGameLog.java) |
| `nfl-roster` — List a NFL team's roster | [src](typescript/src/nfl-roster.ts) | [src](python/nfl_roster.py) | [src](go/nfl-roster/main.go) | [src](java/src/main/java/com/statapi/cookbook/NflRoster.java) |
| `nfl-season-leaders` — Rank NFL season leaders | [src](typescript/src/nfl-season-leaders.ts) | [src](python/nfl_season_leaders.py) | [src](go/nfl-season-leaders/main.go) | [src](java/src/main/java/com/statapi/cookbook/NflSeasonLeaders.java) |
| `nfl-sim-distributions` — See the whole range of outcomes | [src](typescript/src/nfl-sim-distributions.ts) | [src](python/nfl_sim_distributions.py) | [src](go/nfl-sim-distributions/main.go) | [src](java/src/main/java/com/statapi/cookbook/NFLSimDistributions.java) |
| `nfl-sim-scorebox` — Meet six typical games | [src](typescript/src/nfl-sim-scorebox.ts) | [src](python/nfl_sim_scorebox.py) | [src](go/nfl-sim-scorebox/main.go) | [src](java/src/main/java/com/statapi/cookbook/NFLSimScorebox.java) |
| `nfl-sim-summary` — Run your first NFL game simulation | [src](typescript/src/nfl-sim-summary.ts) | [src](python/nfl_sim_summary.py) | [src](go/nfl-sim-summary/main.go) | [src](java/src/main/java/com/statapi/cookbook/NFLSimSummary.java) |
| `nfl-team-standings` — Build the NFL standings | [src](typescript/src/nfl-team-standings.ts) | [src](python/nfl_team_standings.py) | [src](go/nfl-team-standings/main.go) | [src](java/src/main/java/com/statapi/cookbook/NflTeamStandings.java) |
| `nhl-box-score` — Build an NHL box score | [src](typescript/src/nhl-box-score.ts) | [src](python/nhl_box_score.py) | [src](go/nhl-box-score/main.go) | [src](java/src/main/java/com/statapi/cookbook/NhlBoxScore.java) |
| `nhl-season-leaders` — Rank NHL season leaders | [src](typescript/src/nhl-season-leaders.ts) | [src](python/nhl_season_leaders.py) | [src](go/nhl-season-leaders/main.go) | [src](java/src/main/java/com/statapi/cookbook/NhlSeasonLeaders.java) |
| `pga-leaderboard` — Read a PGA golfer's leaderboard finishes | [src](typescript/src/pga-leaderboard.ts) | [src](python/pga_leaderboard.py) | [src](go/pga-leaderboard/main.go) | [src](java/src/main/java/com/statapi/cookbook/PgaLeaderboard.java) |
| `pga-scorecard` — Build a PGA golfer's scorecard | [src](typescript/src/pga-scorecard.ts) | [src](python/pga_scorecard.py) | [src](go/pga-scorecard/main.go) | [src](java/src/main/java/com/statapi/cookbook/PgaScorecard.java) |

## Tier 4 — advanced

| Example | TypeScript | Python | Go | Java |
| --- | --- | --- | --- | --- |
| `dfs-lineup-sim-async-job` — Queue an async 202 SIM job and poll until completion | [src](typescript/src/dfs-lineup-sim-async-job.ts) | [src](python/dfs_lineup_sim_async_job.py) | [src](go/dfs-lineup-sim-async-job/main.go) | [src](java/src/main/java/com/statapi/cookbook/DfsLineupSimAsyncJob.java) |
| `dfs-lineup-sim-auto-optimal` — Generate 20 Optimal GPP Lineups (Zero Config) | [src](typescript/src/dfs-lineup-sim-auto-optimal.ts) | [src](python/dfs_lineup_sim_auto_optimal.py) | [src](go/dfs-lineup-sim-auto-optimal/main.go) | [src](java/src/main/java/com/statapi/cookbook/DfsLineupSimAutoOptimal.java) |
| `dfs-lineup-sim-custom-scenarios` — Reweight game scenarios and add custom shootout branches | [src](typescript/src/dfs-lineup-sim-custom-scenarios.ts) | [src](python/dfs_lineup_sim_custom_scenarios.py) | [src](go/dfs-lineup-sim-custom-scenarios/main.go) | [src](java/src/main/java/com/statapi/cookbook/DfsLineupSimCustomScenarios.java) |
| `dfs-lineup-sim-gpp-build` — Generate EV-maximized NFL GPP lineups with Prefer: wait | [src](typescript/src/dfs-lineup-sim-gpp-build.ts) | [src](python/dfs_lineup_sim_gpp_build.py) | [src](go/dfs-lineup-sim-gpp-build/main.go) | [src](java/src/main/java/com/statapi/cookbook/DfsLineupSimGppBuild.java) |
| `dfs-lineup-sim-nba-build` — Generate EV-optimized NBA Classic GPP lineups | [src](typescript/src/dfs-lineup-sim-nba-build.ts) | [src](python/dfs_lineup_sim_nba_build.py) | [src](go/dfs-lineup-sim-nba-build/main.go) | [src](java/src/main/java/com/statapi/cookbook/DfsLineupSimNbaBuild.java) |
| `dfs-lineup-sim-pool-reselect` — Re-select SIM portfolios in <50ms via cached pool_id | [src](typescript/src/dfs-lineup-sim-pool-reselect.ts) | [src](python/dfs_lineup_sim_pool_reselect.py) | [src](go/dfs-lineup-sim-pool-reselect/main.go) | [src](java/src/main/java/com/statapi/cookbook/DfsLineupSimPoolReselect.java) |
| `dfs-slate-to-salaries` — Rank a DFS slate by salary and value | [src](typescript/src/dfs-slate-to-salaries.ts) | [src](python/dfs_slate_to_salaries.py) | [src](go/dfs-slate-to-salaries/main.go) | [src](java/src/main/java/com/statapi/cookbook/DfsSlateToSalaries.java) |
| `nba-rolling-averages` — Rolling averages over an NBA game log | [src](typescript/src/nba-rolling-averages.ts) | [src](python/nba_rolling_averages.py) | [src](go/nba-rolling-averages/main.go) | [src](java/src/main/java/com/statapi/cookbook/NbaRollingAverages.java) |
| `nfl-sim-overrides` — Ask a what-if question | [src](typescript/src/nfl-sim-overrides.ts) | [src](python/nfl_sim_overrides.py) | [src](go/nfl-sim-overrides/main.go) | [src](java/src/main/java/com/statapi/cookbook/NFLSimOverrides.java) |
| `nfl-sim-trace` — Replay one simulated game | [src](typescript/src/nfl-sim-trace.ts) | [src](python/nfl_sim_trace.py) | [src](go/nfl-sim-trace/main.go) | [src](java/src/main/java/com/statapi/cookbook/NFLSimTrace.java) |

## License

MIT
