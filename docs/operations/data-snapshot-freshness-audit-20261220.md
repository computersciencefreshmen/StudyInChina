# Data Snapshot Freshness & Test Baseline Audit (2026-12-20)

- **Audited worktree**: `.codex-patches/sprint3-20261214` (branch `codex/wave-e-verified-content-growth-20261220`, `HEAD` = `origin/main` `a6438530b04`)
- **Evaluation clock**: `2026-12-20` (`Asia/Shanghai`, via `getTodayDate()`)
- **Mutations made**: **None** — neither `content/data/*.json`, production code, nor `tests/unit/*reviewed-2027*.test.ts` were modified. All parent-root checks were strictly read-only.

---

## 1. Root Cause of `directory_new_school_requires_program` Failures (18 Unit Test Files)

### Summary

On `2026-12-20`, **18 unit test files** (6 in `tests/unit/*reviewed-2027*.test.ts` + 12 in other `*-reviewed-*` / `coverage-pilot-*` files) fail with the exact same error at [`scripts/quality/validate-directory.ts:80-81`](../../scripts/quality/validate-directory.ts):

```ts
if (directory.universities.some(university => !originalSchoolIds.has(university.id)
  && (bySchool.get(university.id) ?? 0) < 1)) throw new Error('directory_new_school_requires_program')
```

This is a **real data-expiry / review-window mismatch in `content/data/*.json`**, NOT a pure test-clock omission:

- Across dates, `validateDirectory(root, date)` flips cleanly from **PASS** on `2026-12-16` to **FAIL** on `2026-12-17`:
  | Date | Result | Offenders | `directory` (uni/prog/sch) | `current` (uni/prog/sch) |
  | --- | --- | --- | --- | --- |
  | `2026-11-17` | FAIL (`directory_field_binding_invalid`) | n/a (later receipts exist up to `2026-12-04`) | — | — |
  | `2026-12-03` | PASS | 0 | 285 / 1311 / 47 | 252 / 138 / 1 |
  | `2026-12-05` | PASS | 0 | 285 / 1313 / 48 | 252 / 139 / 1 |
  | `2026-12-16` | PASS | 0 | 285 / 1313 / 48 | 252 / 139 / 1 |
  | `2026-12-17` | FAIL (`directory_new_school_requires_program`) | 3 | — | — |
  | `2026-12-20` | FAIL (`directory_new_school_requires_program`) | 3 | — | — |

### Exact 3 Offending Post-Cohort Universities

All 3 offending universities are outside the fixed 272-school cohort (`content/maintenance/scope-272.v1.json`) and come from the visual-media (`vm`) import batch of `2026-11-16`/`2026-11-17`. Their university records carry a 90-day `reviewAfter` (`2027-02-14`), whereas their programs carry a 30-day `reviewAfter` (`2026-12-16`) and have **zero** entries in `content/data/identity-acceptances.json`:

| University ID | Status / `verifiedAt` / `reviewAfter` | Raw Programs | Program Status / `reviewAfter` / `identityAcceptances` |
| --- | --- | --- | --- |
| `uni-xian-jiaotong-liverpool-university` | `verified` / `2026-11-17` / `2027-02-14` | `program-vm-xjtlu-digital-media-global-communication-master` | `verified` / `2026-12-16` / `0` |
| | | `program-vm-xjtlu-cultural-creative-industries-master` | `verified` / `2026-12-16` / `0` |
| | | `program-vm-xjtlu-industrial-design-master` | `draft` / `2026-12-16` / `0` |
| `uni-university-of-macau` | `verified` / `2026-11-17` / `2027-02-14` | `program-vm-um-mdes-visual-communication-master` | `verified` / `2026-12-16` / `0` |
| `uni-beijing-normal-hong-kong-baptist-university` | `verified` / `2026-11-17` / `2027-02-14` | `program-vm-bnbu-communication-master` | `verified` / `2026-12-16` / `0` |

**Failure mechanism on `today >= 2026-12-17`**:
1. All 4 `verified` programs fail `isCurrentVerifiedRecord(program, today)` (`"2026-12-16" < "2026-12-17"`), so they drop out of `selectPublishedData()`.
2. Because none of them have an `identity-acceptances.json` receipt, they also drop out of `selectDiscoveryData().programs`.
3. Meanwhile, all 3 parent universities remain fresh (`"2027-02-14" >= "2026-12-20"`), so they stay in `selectPublishedData()` and therefore `selectDiscoveryData().universities` with `0` programs.
4. `validateDirectory` enforces that every post-cohort university visible in `directory.universities` has at least 1 program in `directory.programs`, throwing `directory_new_school_requires_program`.

**Other post-cohort universities checked (33 total)**:
- All 23 `uni-moe-*` schools (`reviewAfter: "2027-01-24"`) have **30/30** programs accepted in `identity-acceptances.json` — they are **not** time bombs.
- Out of 32 `program-vm-*` programs total, only **5** have identity acceptances. No other active post-cohort university currently lacks identity-accepted programs besides the 3 listed above.

### Why `tests/unit/*reviewed-2027*.test.ts` Were NOT Edited

Although the 6 failing `*reviewed-2027*.test.ts` files declare `const TODAY = '2026-11-17'` and call `validateDirectory(root)` / `validateDirectory(process.cwd())` without a date argument:

1. Passing `TODAY` (`'2026-11-17'`) **breaks** with `directory_field_binding_invalid` because `content/data/programs.json` and `field-verifications.json` contain subsequent accepted batches through `2026-12-03`/`2026-12-05` (`identity-acceptances.json` max `acceptedAt`: `2026-12-04`; `field-verifications.json` max `verifiedAt`: `2026-12-03`).
2. Passing a pinned snapshot date such as `getDataReleaseDate(bundle)` (`2026-12-05`) would mask the live failure in `npm run validate:directory` (`scripts/quality/validate-directory.ts:94`) and in the other 12 failing test files.

### Verified Failing vs. Passing Test Inventory on `a6438530b04`

#### `tests/unit/*reviewed-2027*.test.ts` (8 files: 6 failed, 2 passed; 6 failed tests, 82 passed)
- **Passed (2 files)**:
  - `tests/unit/nenu-reviewed-2027.test.ts` (replays immutable payload with `TODAY = '2026-11-16'`, does not call `validateDirectory`)
  - `tests/unit/sjtu-reviewed-2027-sql.test.ts` (does not call `validateDirectory`)
- **Failed (6 files — all at `directory_new_school_requires_program`)**:
  1. `tests/unit/buaa-reviewed-2027.test.ts:59`
  2. `tests/unit/hkbu-reviewed-2027.test.ts:57`
  3. `tests/unit/nwafu-reviewed-2027.test.ts:61`
  4. `tests/unit/sjtu-reviewed-2027.test.ts:52`
  5. `tests/unit/swu-reviewed-2027.test.ts:60`
  6. `tests/unit/xmu-reviewed-2027.test.ts:50`

#### Other live `validateDirectory` unit tests (12 files: 12 failed; 12 failed tests, 37 passed)
7. `tests/unit/coverage-pilot-bit-20261122.test.ts:81`
8. `tests/unit/cufe-five-reviewed-20261122.test.ts:88`
9. `tests/unit/cupb-five-reviewed-20261126.test.ts:130`
10. `tests/unit/dhu-five-reviewed-20261202.test.ts:166`
11. `tests/unit/fzu-five-undergrad-reviewed-20261203.test.ts:133`
12. `tests/unit/nuist-five-reviewed-20261126.test.ts:89`
13. `tests/unit/shutcm-five-reviewed-20261123.test.ts:84`
14. `tests/unit/sues-five-reviewed-20261123.test.ts:81`
15. `tests/unit/sufe-five-reviewed-20261123.test.ts:93`
16. `tests/unit/tjfsu-five-reviewed-20261203.test.ts:113`
17. `tests/unit/ujs-spring-2027-core-reviewed.test.ts:109`
18. `tests/unit/zjut-five-reviewed-20261123.test.ts:80`

> The remaining 5 unit test files referencing `validateDirectory` (`directory-validation.test.ts`, `maintenance-baseline-identity-proof.test.ts`, `maintenance-windows-ocr-reviewed-source.test.ts`, `reviewed-program-name-required-scope.test.ts`, `verified-program-source-url.test.ts`) all use synthetic fixtures with explicit dates and are not affected.

### Recommended Minimal Fixes (Pick Option A or B — Do NOT Fake-Pin Without Addressing Data)

- **Option A (preferred — preserves strict governance)**: Add verified `identity-acceptances.json` + receipt entries for the 4 `verified` programs of `uni-xian-jiaotong-liverpool-university`, `uni-university-of-macau`, and `uni-beijing-normal-hong-kong-baptist-university` (and/or re-verify them from official sources and advance `reviewAfter` beyond `2026-12-20`). This immediately restores `npm run validate:directory` and all 18 failing tests without weakening rules.
- **Option B (minimal consistency fix in `validate-directory.ts` / data)**: During a scheduled data refresh, ensure every post-cohort university's `reviewAfter` never outlives all of its verified/identity-accepted programs (i.e., align the 3 `vm` schools' `reviewAfter` with their programs' review window), OR if the 18 batch regression tests are meant to be immutable snapshot tests rather than duplicate live `npm run validate:directory` checks, split them to pass `getDataReleaseDate(bundle)` while keeping `npm run validate:directory` running against the live wall clock in CI.

---

## 2. Diagnosis of `/api/v1/releases/current` (`dataDate: "2026-12-05"`, `scholarships: 0` vs `rawCounts.scholarships: 436`)

### Code Path

1. [`src/app/api/v1/releases/current/route.ts:7-9`](../../src/app/api/v1/releases/current/route.ts) delegates to `getCurrentCatalogRelease()`.
2. [`src/lib/catalog-api/runtime.ts:139-170`](../../src/lib/catalog-api/runtime.ts) (when `catalogBackend === 'json'`):
   - Computes `operational = deriveCatalogRelease(jsonBundle)` -> [`src/lib/catalog/release.ts:32-50`](../../src/lib/catalog/release.ts) -> `dataDate = getDataReleaseDate(bundle)`.
   - [`src/lib/data/release.ts:3-14`](../../src/lib/data/release.ts) sets `dataDate` to the **maximum** date across all collections (`sources[].accessedAt` and `verifiedAt` on `cities`, `universities`, `programs`, `admissionCycles`, `scholarships`).
   - Computes `evaluatedForDate = getTodayDate()` (live wall clock: `2026-12-20`).
   - Builds `snapshot = getPublicCatalogSnapshot(rawBundle, evaluatedForDate)` ([`src/lib/catalog/public-snapshot.ts:21-43`](../../src/lib/catalog/public-snapshot.ts)):
     - `publicBundle = snapshot.current` = `selectDetailedPublicPrograms(applyFreshFieldVerifications(bundle, selectPublishedData(bundle, today, identities), today, fields), today, bundle)`
     - `directory = snapshot.directory` = `selectDetailedPublicPrograms(selectDiscoveryData(bundle, today, identities, fields), today, bundle)`
   - Sets `publicCounts` / `recordCounts` from `publicBundle`, `rawCounts` from `rawBundle`, `directoryCounts` from `discoveryCounts(directory)`, and `currentOpportunityCounts` / `schoolCoverageCounts` from [`directoryCoverage(directory, rawBundle.universities.length, evaluatedForDate)`](../../src/lib/data/directory-coverage.ts).

### Exact Worktree Snapshot Numbers on `2026-12-20`

- **`dataDate: "2026-12-05"` is genuine snapshot freshness**:
  | Collection | Raw Count | Max `verifiedAt` / `accessedAt` |
  | --- | ---: | --- |
  | `sources` | 3,185 | `2026-12-03` |
  | `cities` | 65 | `2026-11-17` |
  | `universities` | 305 | `2026-11-17` |
  | `programs` | 2,486 | `2026-12-05` |
  | `admissionCycles` | 1,835 | `2026-12-05` |
  | `scholarships` | 436 | `2026-11-26` |
  *(Ledgers: `identity-acceptances.json` max `acceptedAt` = `2026-12-04`; `field-verifications.json` max `verifiedAt` = `2026-12-03`, max `reviewAfter` = `2027-01-02`.)*

- **Why `publicCounts.scholarships === 0` (out of `rawCounts.scholarships === 436`)**:
  `selectPublishedData()` ([`src/lib/data/publication.ts:65-97`](../../src/lib/data/publication.ts)) requires `isCurrentVerifiedRecord(record, today)` (`status === 'verified' && reviewAfter >= today`). Across all 436 scholarships, **`reviewAfter` ranges from `2026-08-06` to `2026-12-17`**, so **0 of 436** are fresh on `2026-12-20`:
  - `stale` (`deadline: null`): 352
  - `stale` (`deadline < 2026-12-20`): 62
  - `stale` (`deadline >= 2026-12-20`): 3 (`blcu`, `bfsu`, `sch-gap-local-tjfsu-china-link-scholarship`)
  - `draft` (`deadline: null`): 18
  - `verified` (`deadline >= 2026-12-20`, **`reviewAfter: "2026-12-17"`**): 1 (`scholarship-xmu-new-international-students-bachelor-chinese-2027-first`) — **overdue by 3 days** as of `2026-12-20` (and its 4 field verifications also expire on `2026-12-17`).

- **Why `currentOpportunityCounts.scholarships === 0` (even though `directoryCounts.scholarships === 42`)**:
  - `selectDiscoveryData()` retains **47** scholarships via `identity-acceptances.json`; `selectDetailedPublicPrograms()` keeps **42** (dropping 5 programme-specific awards whose linked programs did not pass `hasDetailedPublicProgram`).
  - `directoryCoverage()` ([`src/lib/data/directory-coverage.ts:11-12`](../../src/lib/data/directory-coverage.ts)) counts only directory scholarships with `deadline && deadline >= today && applicationUrl && hasCurrentDirectoryField('deadline') && hasCurrentDirectoryField('applicationUrl')`.
  - **0 of the 47** identity-accepted scholarships have `deadline >= "2026-12-20"`. The 4 unexpired scholarships (BLCU, BFSU, TJFSU China Link, XMU) have **no** `identity-acceptances.json` entry and overdue `reviewAfter`, so none of them enter `directory.scholarships`.

- **Strict API projection vs. UI unified catalog overlay (`getUnifiedCatalogData`)**:
  | Projection Path | Universities | Programs | Admission Cycles | Scholarships | Rule |
  | --- | ---: | ---: | ---: | ---: | --- |
  | `rawCounts` (`content/data/*.json`) | 305 | 2,486 | 1,835 | 436 | Raw JSON files |
  | `publicCounts` (`selectPublishedData` + `selectDetailedPublicPrograms`) | 252 | 97 | 102 | **0** | Strict fresh `verified` + core-facts v2 |
  | `directoryCounts` (`selectDiscoveryData` + `selectDetailedPublicPrograms`) | 285 | 98 | 103 | **42** | Strict identity-accepted + core-facts v2 |
  | `currentOpportunityCounts` (`directoryCoverage`) | 14 schools | 66 | 71 | **0** | Open/upcoming/rolling + unexpired verified deadline |
  | **UI unified path** (`selectUnifiedOfficialBundle`, [`src/lib/data/load.ts:64-88`](../../src/lib/data/load.ts)) | **296** | **2,449** | **1,792** | **356** (355 `stale`, 1 `verified`) | Non-draft/non-archived official + `isEligibleScholarship` (`deadline === null \|\| deadline >= today`); marks overdue items `needsRefresh: true` |

  **Takeaway**: `dataDate: "2026-12-05"` is real snapshot staleness (no verified writes since Dec 5), and `publicCounts.scholarships: 0` / `currentOpportunityCounts.scholarships: 0` accurately reflect that **zero** scholarships are currently within a fresh `reviewAfter` window or carry an unexpired verified identity-accepted deadline. The public UI pages still display **356** scholarships via the `selectUnifiedOfficialBundle` overlay with `needsRefresh` badges.

---

## 3. Read-Only Inventory of Dirty Parent Root (`D:\学过的课程\github_profile_work\StudyInChina`)

- **Branch / `HEAD`**: `main` at `87751c956de` (*Merge pull request #35 from computersciencefreshmen/codex/fix-admin-token-usage-6fb07cbe*) — **far behind** `origin/main` (`a6438530b04`).
- **`.gitignore` gap on parent `main`**: Unlike `origin/main`, parent root's `.gitignore` does **not** ignore `.tmp/` (only `quality/minimax-harvest/claims/`), so `.tmp/` accounts for **25,797 / 37,567 (68.7%)** of all untracked entries.
- **Worktree warning**: `git worktree list` shows **50+ active/historical worktrees** (including `.codex-patches/*`). Never run `rm -rf .codex-patches` or `git clean -fdx` in the parent root.
- **Parent root `content/data/*.json` is strictly older than `origin/main`**:
  - `sources.json`: 2,641 (max `accessedAt`: `2026-11-17`) vs `origin/main` 3,185 (`2026-12-03`)
  - `cities.json`: 65 (max `verifiedAt`: `2026-11-17`) vs `origin/main` 65 (`2026-11-17`)
  - `universities.json`: 282 (max `verifiedAt`: `2026-11-17`) vs `origin/main` 305 (`2026-11-17`)
  - `programs.json`: 2,074 (max `verifiedAt`: `2026-11-17`) vs `origin/main` 2,486 (`2026-12-05`)
  - `admission-cycles.json`: 1,666 (max `verifiedAt`: `2026-11-17`) vs `origin/main` 1,835 (`2026-12-05`)
  - `scholarships.json`: 396 (max `verifiedAt`: `2026-10-13`, max `reviewAfter`: `2026-10-16`, `stale: 378`, `draft: 18`) vs `origin/main` 436 (`2026-11-26`, max `reviewAfter`: `2026-12-17`)
  - *No newer verified snapshot exists in the dirty parent root.*

### Exact `git status --short --untracked-files=all` Summary (Total: **37,567** entries: **132 `M`**, **37,435 `??`**)

| Directory / File | Total | Modified (`M`) | Untracked (`??`) | Notes |
| --- | ---: | ---: | ---: | --- |
| `.tmp/` | 25,797 | 0 | 25,797 | Ephemeral scratch/caches: `minimax-verification` (10,165), `minimax-enrichment` (8,328), `verification-test-cache` (2,958), 5× test caches (580 each), `expiry-publication-tests` (454), etc. Ignored on `origin/main`. |
| `quality/` | 11,050 | 0 | 11,050 | 172 unique subdirectories; largest: `deadline-sweep-20261019` (1,659), `program-expansion-20261013` (1,525), `minimax-catalog-maintenance-20261009` (1,192), `minimax-bounded-source-crawl-20261009` (700), `admin-bridge-finalization-20261011` (638). |
| `outputs/` | 148 | 0 | 148 | Generated outputs (e.g., `visual-media-personal-brief-2026-11-17`: 67). |
| `tests/` | 135 | 27 | 108 | `tests/unit`: 133 (`M=27`, `??=106`). |
| `scripts/` | 127 | 13 | 114 | `scripts/ingestion`: 103 (`M=12`, `??=91`), `scripts/catalog`: 1 `M`. |
| `docs/` | 119 | 2 | 117 | `docs/operations`: 86 (`M=1`, `??=85`), `docs/priority-official-harvest.md` (`M`). |
| `src/` | 90 | 56 | 34 | App routes, admin components, `catalog-api`, `data`, `seo`, `proxy.ts`. |
| `workers/` | 34 | 19 | 15 | `workers/ingestion` (18), `workers/catalog-api` (10), `workers/release-builder` (2), `workers/publisher` (2), `workers/entity-materializer` (2); includes `.tmp/` dirs under workers. |
| `content/` | 20 | 6 | 14 | Modified: 6 `content/data/*.json` (older than `origin/main`). Untracked: `content/collections/`, `content/data/program-localizations.json`, `content/imports/`, `content/targets/`, `content/verification/`. |
| `.design-preview/` | 19 | 0 | 19 | Local design preview files. |
| `public/` | 14 | 1 | 13 | `public/icon.svg` (`M`) + 13 untracked assets. |
| `.github/` | 3 | 2 | 1 | `official-catalog-harvest.yml`, `vercel-production-alias.yml` (`M`) + 1 untracked. |
| `infra/` | 2 | 0 | 2 | Untracked infra files. |
| Root files | 9 | 6 | 3 | `M`: `.env.example`, `.gitattributes`, `next.config.ts`, `package-lock.json`, `package.json`, `tsconfig.json`. `??`: `CLAUDE.md`, `MINIMAX_CLAUDE_CODE_STRICT_QUARANTINE_PROMPT.md`, `.tmp-second-wave-coverage.json`. |

---

## 4. Safe Cleanup & Snapshot-Refresh Playbook

### Phase A — Safe Parent-Root Hygiene (Do NOT Delete Worktrees or Unique Evidence)

1. **Snapshot safety archive first** (outside git repo, e.g. `D:\backups\studyinchina-root-dirty-20261220\`):
   - Export `git diff > parent-root.patch` and `git status --short --untracked-files=all > parent-root-status.txt`.
   - Copy untracked **non-cache** source/docs/content dirs if any work might still be unmerged: `content/data/program-localizations.json`, `content/collections/`, `content/imports/`, `content/targets/`, `content/verification/`, `docs/operations/`, `outputs/`, `scripts/`, `src/`, `tests/`, `workers/`, `infra/`, `public/`, `CLAUDE.md`, `MINIMAX_CLAUDE_CODE_STRICT_QUARANTINE_PROMPT.md`.
2. **Quarantine/prune disposable caches only** (after verifying no running ingestion/supervisor processes hold locks):
   - Move `.tmp/` (25,797 files), `.tmp-second-wave-coverage.json`, `workers/*/.tmp/`, and `.design-preview/` out of the repo (or remove after confirming backups).
   - Audit `quality/` (11,050 files, 172 subdirs) against receipts referenced by `origin/main` `content/data/identity-acceptances.json` and `content/data/field-verifications.json` before archiving or removing anything in `quality/`.
3. **Never touch `.codex-patches/` directly** — use `git worktree remove <path>` only after confirming each worktree's branch is merged or archived.
4. **Reset parent root `main` to `origin/main` only after steps 1–2**: fast-forward `main` to `origin/main` so `.gitignore` covers `.tmp/` and `.codex-patches/`, and continue all feature work strictly in dedicated worktrees.

### Phase B — Snapshot Freshness Refresh & CI Green Restore (On a Dedicated Branch off `origin/main`)

1. **Fix the immediate `validate:directory` blocker (3 `vm` schools)**:
   - Re-verify the 4 `verified` programs under `uni-xian-jiaotong-liverpool-university`, `uni-university-of-macau`, and `uni-beijing-normal-hong-kong-baptist-university` from official sources.
   - Add standard `identity-acceptances.json` receipts (or align university `reviewAfter` with program `reviewAfter` if the programs are intentionally deferred).
   - Confirm `npm run validate:directory` passes on live `getTodayDate()`.
2. **Refresh scholarships (restore `publicCounts.scholarships > 0` and `currentOpportunityCounts.scholarships > 0`)**:
   - Priority 1 (quickest win): re-verify the 4 scholarships with unexpired deadlines (`>= 2026-12-20`) — especially `scholarship-xmu-new-international-students-bachelor-chinese-2027-first` (deadline `2027-04-30`, expired only on `2026-12-17`), plus `scholarship-blcu-beijing-international-students-2027` (`2027-01-12`), `scholarship-bfsu-iclt-one-semester-spring-2027` (`2026-12-30`), and `sch-gap-local-tjfsu-china-link-scholarship` (`2026-12-30`) — advancing `reviewAfter` and recording `identity-acceptances.json` + `field-verifications.json` receipts for `deadline` and `applicationUrl`.
   - Priority 2: refresh rolling / 2027-cycle national/provincial/university scholarships (`352` stale `deadline: null` records) in bounded batches.
3. **Verify post-refresh health**:
   - Run `npm run validate:directory` (must exit 0 on current `Asia/Shanghai` date).
   - Run all 18 previously failing `validateDirectory` unit tests (including the 6 `*reviewed-2027*.test.ts`).
   - Confirm `/api/v1/releases/current` reflects the new `dataDate`, non-zero `publicCounts.scholarships`, and non-zero `currentOpportunityCounts.scholarships`.
4. **Prevent silent recurrence**:
   - Add a scheduled monitor / CI check that warns **7 days before** either:
     - any post-cohort university's last `verified` (non-identity-accepted) program hits `reviewAfter`, or
     - `publicCounts.scholarships` / `currentOpportunityCounts.scholarships` drops to `0`.
