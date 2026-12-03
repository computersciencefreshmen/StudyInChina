# Batch verification of the current catalog

This tool checks all six `content/data` collections against freshly captured official sources. It produces review candidates and a difference report, while preserving the existing quarantine, human review and strict publication gates. HTTP success and a model saying “supported” never change a record to `verified`.

```powershell
# Inventory and build the complete 6-collection queue; no network or model charge.
npm run minimax:verify -- --prepare

# Inspect public effective configuration without source/model calls or output files.
npm run minimax:verify -- --use-ccswitch --audit-config

# Fetch two records' official sources without a model call.
npm run minimax:verify -- --fetch-only --limit 2

# Smoke test the existing CC Switch MiniMax provider with two records.
npm run minimax:verify -- --use-ccswitch --limit 2

# Run the complete catalog, with two batches at a time. Repeat to resume.
npm run minimax:verify -- --use-ccswitch --all --concurrency 2 --batch-size 2

# Quota checks apply automatically. Choose a higher effort only for harder comparisons.
npm run minimax:verify -- --use-ccswitch --effort medium --limit 2

# Inspect a historical workload without resuming it.
node --import tsx scripts/ingestion/minimax-workload-runner.ts --run 9dd414cb9cb419af --inspect

# Refresh actual API usage accounting; historical response imports are idempotent.
node --import tsx scripts/ingestion/minimax-usage-ledger.ts --seed-historical --daily-target 144000000 --output .tmp/minimax-verification/usage-ledger.json

# Read current provider plan quota without a model call.
node --import tsx scripts/ingestion/minimax-quota.ts --use-ccswitch

# Inspect a saved run by its printed run ID. This makes no model or source calls.
npm run minimax:verify -- --report-only --run 698fd533401f3de8

# Retry an exact, qualified recovery list in an isolated run, one record per batch.
# The list must use the frozen queue and have readable new evidence or a model defect.
npm run minimax:verify -- --use-ccswitch --all --quota-guard --batch-size 1 --task-ids-file .tmp/minimax-verification/recovery-task-ids.json --recovery-from 9dd414cb9cb419af --retry-unconfirmed --checkpoint-max-age-hours 168

```

`--use-ccswitch` opens `~/.cc-switch/cc-switch.db` read-only and selects the current official MiniMax Claude provider. The verifier uses its endpoint and credential. Each new comparison requests `MiniMax-M4` in the verification process, independently of the model selected in CC Switch.

Every M4 run queries the official Token Plan endpoint using the same credential before any source retrieval and before each model attempt. It checks a unique M4 quota row when present, or a unique compatible shared `general` row. It requires a current five-hour window and either a current weekly window or an explicit unlimited weekly status. Admission keeps a 5% reserve in each limited window, and pauses on ambiguous, stale or unknown quota. An attempt with a lost network reply records the unknown result without immediately resending the call. Saved `quota.json` and usage receipts record admission and reported consumption. [Official Token Plan quota API](https://platform.minimax.cn/docs/token-plan/faq).

M4 uses adaptive thinking and defaults to `low` effort. `--effort low|medium|high|xhigh|max` selects the effort for a new run. Thinking tokens count toward the 16,384 output limit, and higher effort can increase runtime and token use. [Anthropic thinking and effort](https://platform.minimax.cn/docs/api-reference/text-anthropic-api), [OpenAI thinking and effort](https://platform.minimax.cn/docs/api-reference/text-openai-api).

`--audit-config` validates the configured official endpoint and model options, prints public metadata, and exits before loading catalog data or making network calls. Every new M4 run has a versioned ID containing its effective model configuration. Use the printed ID with `--report-only --run` to inspect M4 or legacy checkpoints. A model or effort change creates fresh comparison checkpoints. Historical reports and recovery snapshots retain their original identities.

CC Switch may point the live Claude settings at a local takeover proxy (`http://127.0.0.1:...`) and set a Claude alias such as `haiku`. The current provider stored in CC Switch establishes the official upstream endpoint and actual MiniMax model; this verifier uses that provider directly. Consequently the local proxy credential is never forwarded to a guessed public endpoint, and an additional Claude Code subprocess is unnecessary.

Alternatively, put your subscription credential in `.env.local` as `MINIMAX_API_KEY` and set `MINIMAX_API_URL` to an official MiniMax endpoint for the same region. The verifier also accepts an official `ANTHROPIC_BASE_URL` ending in `/anthropic` with `ANTHROPIC_API_KEY` or `ANTHROPIC_AUTH_TOKEN`. The credential must pass the official subscription quota check before comparison starts.

Only public catalog records and official source text leave the computer. Environment files, repository files and API credentials are not part of the model prompt. Credentials are used only in the authorization header sent to one of the allowlisted official MiniMax API hosts. Source redirects are restricted to registered official hosts, use no API authorization header, and honor robots.txt. Capture has a byte limit, timeout and bounded retry. PDF extraction uses existing `pdftotext`/`PDFTOTEXT_PATH`; a missing extractor yields `unconfirmed`.

Output is in the ignored `.official-harvest/minimax-verification/<input-hash>/` directory. `manifest.json` contains counts and the input hash; `input-snapshot.json` freezes the six input collections; `queue.json` inventories every record; `run-receipt.json` records the PID, provider, model, concurrency and resumed count without credentials; `progress.json`/`status.json` atomically update after every batch; `sources/` contains retrieval receipts and bounded source text; `snapshots/` contains original bytes with SHA-256 hashes; `responses/` contains model results, usage and request hashes; `records/` contains atomic checkpoints; `report.json`, `report.md` and `differences.json` report field-level results. Record checkpoints default to 24-hour reuse; `--checkpoint-max-age-hours 168` retains matching audit work for seven days across quota windows. Source receipts always retain their separate 24-hour capture policy. Neither retention policy renews publication verification dates. A changed input, prompt version or model triggers re-evaluation. Exact recovery selections have their own run identity and reuse attempted checkpoints, including failed outcomes, to prevent repeated charging for the same selection. Ranking publisher/own-university URLs accepted by the production schema receive separate synthetic evidence sources; ranking fields cannot use unrelated admissions snapshots. These synthetic sources do not change the production source registry or add catalog tasks. To force refetching an inaccessible source immediately, remove only its known receipt file or start again after its 24-hour cache window.

Recovery is qualified before any model call. A previously blocked registered source becoming readable qualifies as new evidence when unresolved claims remain. A changed existing page hash alone does not: counters, navigation and news can change without changing any relevant claim. Such changes remain an independent-review backlog and need a reviewed subsequent snapshot before another comparison. Fully supported records are never automatically repeated. Quota/authentication/transport interruptions are not missing model verdicts. Baseline continuation handles admission interruptions, and recoverable model failures or malformed verdicts use a bounded isolated selection. Quota-interrupted recovery checkpoints remain resumable. Both the ledger and verifier startup check earlier sibling selections, so changing selector membership cannot replay the same task and evidence; actual failed model attempts remain bounded.

## Historical baseline and the full-field recovery ledger

Inspect a saved baseline without model calls or state writes:

```powershell
node --import tsx scripts/ingestion/minimax-quota-supervisor.ts --run 9dd414cb9cb419af --inspect
```

The legacy supervisor and workload runner use bare input-hash IDs. The M4 verifier uses model-specific IDs, so their launch readiness is disabled for this verifier. The archived reports and field ledger remain readable. Build the ledger from a saved baseline to prepare qualified manual recovery selections:

```powershell
node --import tsx scripts/ingestion/build-minimax-recovery-ledger.ts --run 9dd414cb9cb419af
```

`recovery-ledger.json` inventories every frozen factual claim, including those
never attempted. The Markdown ledger separates real parsed model responses,
HTTP failures, source failures, output omissions/duplicates and quote defects,
and gives exact one-record guarded commands for its immutable selector files.
This remains a review ledger: source text can refer to a different program,
academic year, currency or fee period even when a quote matches exactly.

Exact quote validation rejects missing/duplicate verdicts, quotes absent from the captured text, unsupported nulls/composites, mismatching numeric evidence and ambiguous dates. Replacement strings must themselves appear in the quote: missing evidence cannot become a contradiction. `supported` and `contradicted` mean candidate comparison only. Findings can still be semantically incorrect or refer to an unrelated passage; human review must match the exact program, intake, currency and billing period before existing promotion procedures are used. Long source text is explicitly marked truncated, and absence outside the sent text remains unconfirmed. Authentication, configuration and rate-limit errors stop further batches after bounded retries and record a fatal/incomplete receipt; repeat the same command to resume, including failed model requests. Full runs can consume substantial time and API tokens; the default command processes two records and `--all` explicitly selects the complete catalog.

Use `--report-only --run <run-id>` to read a specific run's frozen `input-snapshot.json`. The verifier validates the snapshot hash and prompt version before using its checkpoints. It writes `partial-report.json`, `partial-report.md` and `partial-differences.json` alongside the saved run. Its counts distinguish attempted records, candidate field support/differences, unconfirmed fields, records needing review and model errors. `publicationApprovedRecords` always remains zero. Later catalog edits require a fresh run against the new snapshot.

Protocol references: [MiniMax OpenAI compatibility](https://platform.minimax.io/docs/api-reference/text-openai-api), [MiniMax domestic Anthropic compatibility](https://platform.minimax.cn/docs/api-reference/text-anthropic-api).
