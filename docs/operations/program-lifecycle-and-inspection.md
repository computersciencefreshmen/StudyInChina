# Program Soft-Archival Lifecycle & Tiered Inspection Operations

StudyInChina never physically hard-deletes programs from `content/data/programs.json` or `content/maintenance/inspection-state.json`. Programs transition through an explicit **four-state soft-archival lifecycle** (`verified/active`, `cycle_closed/paused`, `archived/discontinued`, `withdrawn`) backed by automated three-tier HTTP and content-hash inspection scripts.

---

## 1. Four-State Soft-Archival Lifecycle

Lifecycle resolution is implemented in `resolveProgramLifecycle()` (`src/lib/data/publication.ts`) and unified catalog projection (`selectUnifiedOfficialBundle()` / `selectUnifiedProgramForDetail()`):

1. **`verified / active`**
   - **Fresh verified** (`status: 'verified'`, `reviewAfter >= today`): Full confirmed program profile with current review window. Ranked in Tier 1 top results, eligible for `confirmedMatches` in AI Match, and included in `sitemap.xml` when `isIndexableProgram()` passes.
   - **`Needs refresh` / prior-cycle reference** (`status: 'verified' && reviewAfter < today`, or `status: 'stale'`): Remains visible in catalog search and detail pages with its official facts intact, `lastVerified` date, and an explicit `"Needs refresh"` notice. Downranked below fresh verified records, placed in `needsVerification` in AI Match, and excluded from `sitemap.xml` (`noindex, follow`).
2. **`cycle_closed / paused`**
   - Assigned when `lifecycleState` is `'cycle_closed'` or `'paused'`, or when all non-draft admission cycles for the program have `getApplicationState(cycle, today)` in `['closed', 'previous-cycle']`.
   - Remains browseable in the catalog (excluded from `applicationState=open` and active-cycle AI Match), displays prior-cycle deadline/tuition reference alongside a prominent **"Notify me when next cycle opens"** `DeadlineAlertCapture` lead-capture form, and stays indexable (`200`, `index, follow`) when the profile is complete.
3. **`archived / discontinued`**
   - Assigned when `status === 'archived'` or `lifecycleState === 'archived'` (manually or after `>= 2` consecutive confirmed HTTP `404`/`410` responses).
   - **Never hard-deleted.** Hidden from catalog search, filters, AI Match, and `sitemap.xml`.
   - Detail route returns HTTP `301` via `src/proxy.ts` if `replacementSlug` is configured; otherwise HTTP `200` with `<meta name="robots" content="noindex, follow" />`, a prominent archive/discontinued banner, and up to **3 automatically recommended active same-school / same-major alternatives** (`selectArchivedAlternatives()`).
4. **`withdrawn`**
   - Commercial non-degree language training noise, test listings, or administrative/service packages matched by `programWithdrawalReason()` (`src/lib/program-publication-policy.mjs`) or `lifecycleState: 'withdrawn'`.
   - Excluded from catalog, AI Match, and `sitemap.xml`; kept on the crawler re-ingestion blacklist; detail route emits HTTP `410` (via `src/proxy.ts` / `program-lifecycle-redirects.ts`) or `404` fallback with `noindex, nofollow`.

---

## 2. SEO, HTTP Status & Sitemap Matrix

| Lifecycle State | Catalog / Search / AI Match | `sitemap.xml` | Detail Route (`/[locale]/programs/[slug]`) | `robots` Meta | Detail Page UX |
| --- | --- | --- | --- | --- | --- |
| `active` (`verified`, `reviewAfter >= today`) | Included (Tier 1 top rank) | Included (if `isIndexableProgram`) | HTTP `200` | `index, follow` | Full verified profile |
| `active` (`needsRefresh`: overdue `reviewAfter` or `stale`) | Included (downranked; AI Match `needsVerification`) | Excluded | HTTP `200` | `noindex, follow` | `lastVerified` date + `"Needs refresh"` notice |
| `cycle_closed` / `paused` | Included (excluded from `applicationState=open`) | Included (if complete profile) | HTTP `200` | `index, follow` (if complete; else `noindex, follow`) | Prior-cycle reference + `"Notify me when next cycle opens"` |
| `archived` / `discontinued` | Excluded | Excluded | HTTP `301` (if `replacementSlug`) else HTTP `200` | `noindex, follow` | Archive banner + 3 active alternatives |
| `withdrawn` | Excluded + crawler blacklist | Excluded | HTTP `410` (or `404` fallback) | `noindex, nofollow` | Never rendered |

---

## 3. Three-Tier Maintenance Inspection Cadences

All three inspection scripts share the HTTP probing engine in `scripts/maintenance/inspect-tier1-official.ts` (mirroring `scripts/check-links.mjs` per-host throttling of `1` concurrent request per host, bounded overall concurrency, and `HEAD` -> ranged `GET` confirmation) and persist state in `content/maintenance/inspection-state.json` (`schemaVersion: 1`).

| Tier | Script & Command | Target Scope | Cadence | Inspection Mode |
| --- | --- | --- | --- | --- |
| **Tier 1** | `scripts/maintenance/inspect-tier1-official.ts`<br>`npm run inspect:tier1` | Top 1,000–2,000 official verified & prior-cycle programs (`content/data/programs.json`), prioritized by fresh `verified`, QS-ranked universities, Double First-Class (`targets.v1.json`), and English-taught | **3 rounds / year** | HTTP `HEAD` -> ranged `GET` availability + diff report (`--round`) |
| **Tier 2** | `scripts/maintenance/inspect-tier2-english.ts`<br>`npm run inspect:tier2` | English-taught programs across official `programs.json` and collected feed (`content/third-party/details.json` or `--feed-git-ref origin/catalog-program-feed`) | **Quarterly** | HTTP confirmation + normalized SHA-256 content-hash diff (`lastContentHash`) |
| **Tier 3** | `scripts/maintenance/inspect-tier3-longtail.ts`<br>`npm run inspect:tier3` | Long-tail Chinese-taught & non-English programs across official `programs.json` and collected feed | **Semi-annual** | HTTP `HEAD` -> ranged `GET` dead-link check + 2-strike soft-archival |

---

## 4. Auto-Archival Threshold & `403`/`429`/Timeout Safety Rules

1. **Dry-run by default (`--dry-run`):** Every inspection script defaults to `--dry-run`. Dry runs compute the full diff report and preview pending/archivable records without modifying `content/maintenance/inspection-state.json` or `content/data/programs.json`.
2. **Two-strike hard-failure threshold (`consecutiveHardFailures >= 2`):**
   - A probe is classified as a **hard failure** *only* when both `HEAD` fails and a confirming `GET` returns HTTP `404` or `410`.
   - First confirmed `404`/`410` (`consecutiveHardFailures: 1`): recorded as `hard_failure_pending` in the ledger; **the program is NOT archived**.
   - Second uninterrupted consecutive confirmed `404`/`410` (`consecutiveHardFailures >= 2`) with `--apply`:
     - **Official records (`programs.json`)**: updated in place to `status: 'archived'` and `lifecycleState: 'archived'` (`autoArchivedAt` recorded in `inspection-state.json`). **Never physically deleted.**
     - **Collected feed records**: `lifecycleRecommendation: 'archived'` and `autoArchivedAt` recorded in `inspection-state.json`, and the ID is added to `excludedCollectedIds` so feed publication and `sitemap.xml` exclude it without deletion.
3. **`403` / `429` / `5xx` / Timeout / Network Safety Rule:**
   - HTTP `403` (WAF/bot protection), HTTP `429` (rate limiting), HTTP `5xx` (upstream server error), request timeouts, and transient network errors are classified as **`warning`**, never as hard failures.
   - Warnings **never** increment `consecutiveHardFailures` and **never** trigger auto-archival; the consecutive hard-failure streak resets to `0` so archival only happens after two uninterrupted consecutive `404`/`410` confirmations.
4. **Healthy recovery (`2xx` / `3xx`):**
   - Resets `consecutiveHardFailures` to `0` and clears any pending failure state.

---

## 5. CLI Usage & Operations Runbook

### Preview (Dry Run — Default)

```bash
# Tier 1: Top 1,500 official programs (3 rounds/year)
npm run inspect:tier1 -- --limit 1500 --round 2026-R3 --markdown .tmp/tier1-report.md --json .tmp/tier1-report.json

# Tier 2: Quarterly English-taught HTTP + content-hash diff against catalog-program-feed
npm run inspect:tier2 -- --feed-git-ref origin/catalog-program-feed --markdown .tmp/tier2-report.md

# Tier 3: Semi-annual long-tail Chinese-taught dead-link preview
npm run inspect:tier3 -- --feed-git-ref origin/catalog-program-feed --limit 2000 --markdown .tmp/tier3-report.md
```

### Apply State Updates & 2-Strike Soft Archival

```bash
npm run inspect:tier1 -- --apply --limit 1500 --round 2026-R3
npm run inspect:tier2 -- --apply --feed-git-ref origin/catalog-program-feed
npm run inspect:tier3 -- --apply --feed-git-ref origin/catalog-program-feed
```

### Common Flags

- `--dry-run` (default): Simulate without writing `inspection-state.json` or `programs.json`.
- `--apply`: Persist `content/maintenance/inspection-state.json` and soft-archive `>= 2` consecutive `404`/`410` official records in `--programs-file`.
- `--limit <n>`: Cap inspected records (Tier 1 defaults to `1500`).
- `--round <label>`: Explicit round label (e.g., `2026-R3`, `2026-Q4`, `2026-H2`).
- `--state-file <path>`: Override `content/maintenance/inspection-state.json`.
- `--programs-file <path>`: Override `content/data/programs.json`.
- `--feed-file <path>` / `--feed-git-ref <ref>`: Override collected feed input.
- `--concurrency <n>` / `--timeout <ms>` / `--retries <n>`: Tune probing limits (per-host concurrency is locked to `1`).

### Restoring a Reactivated or False-Positive Archived Program

If an institution restores a discontinued URL or introduces a replacement page:
1. For a moved program with an active successor, set `replacementSlug` in `content/data/programs.json` and register it in `PROGRAM_REPLACEMENT_SLUGS` (`src/lib/program-lifecycle-redirects.ts`) so `src/proxy.ts` serves HTTP `301`.
2. For a reactivated program, verify the live official source, restore `status: 'verified'` (with updated `verifiedAt` and `reviewAfter`) and `lifecycleState: 'active'` in `content/data/programs.json`, and reset `consecutiveHardFailures: 0` / `autoArchivedAt: null` in `content/maintenance/inspection-state.json`.
3. Run `npm run validate:data -- --directory-safe-expiry`, `npm run validate:maintenance`, and `npx vitest run tests/unit/lifecycle-inspection.test.ts` before committing.
