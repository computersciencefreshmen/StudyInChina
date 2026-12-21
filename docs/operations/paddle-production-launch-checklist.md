# Paddle Billing Production Launch Checklist

Study in China Atlas (`https://studyinchinaatlas.com`) uses **Paddle Billing v2** (`Paddle.com Market Limited`) as its primary Merchant of Record (`BILLING_PROVIDER=paddle`) for one-time self-serve SaaS passes.

Provider resolution precedence in `src/lib/billing/provider.ts` (`resolveActivePaymentProviderId`):
1. Explicit `BILLING_PROVIDER` (`paddle` or `creem`, trimmed & case-insensitive)
2. `PADDLE_API_KEY` (if non-empty) → `paddle` (prevents a lingering `CREEM_API_KEY` from hijacking checkout)
3. `CREEM_API_KEY` (if non-empty) → `creem`
4. Default fallback → `paddle`

---

## 1. Paddle Vendor Portal — Account, Identity (KYC/KYB) & Payout Setup

1. Create/sign in to **Paddle Sandbox** (<https://sandbox-vendors.paddle.com>) and **Paddle Live** (<https://vendors.paddle.com>).
2. Complete **Business Verification (KYC / KYB)** in Live portal:
   - Legal entity / sole proprietor name: **Hanyu Yang (Henry Yang)**, sole proprietor of **Study in China Atlas** (must match `/[locale]/terms`).
   - Government-issued photo ID + proof of address (or company docs if registered entity).
   - Business category: **SaaS / Digital Software & Data Directory** (100% self-serve; no consulting, agency, or human writing services).
   - Support email: `support@studyinchinaatlas.com` (verified domain mailbox; ensure inbox receives replies and Paddle notices).
3. Configure **Payout Method** (bank account / Payoneer / Wire per supported country) and complete W-8BEN / tax form.
4. Configure **Checkout Settings**:
   - **Default payment link**: `https://studyinchinaatlas.com/en/match` (required so Paddle's `POST /transactions` returns a valid `data.checkout.url` hosted fallback if `paddle.js` overlay is blocked).
   - **Approved domain**: `studyinchinaatlas.com` (and preview/localhost only in Sandbox).
   - **Receipt / Buyer Support email**: `support@studyinchinaatlas.com`.

---

## 2. Domain Approval & Compliance Checklist

Before submitting `studyinchinaatlas.com` for Paddle domain approval, confirm every item below against the **live production site**:

### Verified on `/[locale]/pricing` (all 6 locales: `en`, `zh`, `ru`, `de`, `fr`, `es`)
- [x] Clear self-serve SaaS software descriptions and prices:
  - Free: `$0` Open Directory & Starter Match
  - Tier 1: **Single-School Pack** (`$9.90 / ¥69`, one-time, 180-day access · 1 cycle)
  - Tier 2: **180-Day Season Pass** (`$29.00 / ¥199`, one-time, 180-day access · up to 5 Playbook schools; regional PPP `$14.90–$19.00`)
- [x] Zero automatic renewal / clear one-time payment disclosure (`billingFacts[0]`).
- [x] Authorized Merchant of Record disclosure naming `Paddle.com Market Limited (Paddle.com)` (`billingFacts[1]`).
- [x] Visible **14-day refund policy** (`billingFacts[2]`) with `support@studyinchinaatlas.com`.
- [x] Clickable policy links directly on `/pricing`:
  - `mailto:support@studyinchinaatlas.com`
  - `/[locale]/terms` (Terms of Service — names Hanyu Yang / Study in China Atlas, pricing, MoR, 14-day refunds, no guarantee)
  - `/[locale]/privacy` (Privacy Policy)
  - `/[locale]/disclaimer` (Disclaimer & Refund Policy — 14-day refund terms)
  - `/[locale]/contact` (Contact Support)
- [x] Zero placeholder phone numbers or WhatsApp numbers (`NEXT_PUBLIC_WHATSAPP_NUMBER` / `NEXT_PUBLIC_WHATSAPP_URL` stay hidden when unset).
- [x] Zero human consulting, essay writing, admission guarantee, or agency lead-gen offers on `/pricing` or `PaywallPricingDrawer`.

### Follow-Up Compliance Findings Outside Pricing Page (Fix Before Submitting Domain)
Paddle reviewers frequently inspect linked pages beyond `/pricing`. Address these items before requesting Live domain approval:

1. **`src/i18n/tools.ts` (`/[locale]/tools` CTA linking to `/pricing`)**:
   - Currently labels the button to `/[locale]/pricing` as `"See Certainty Review Options"` (`en`), `"查看人工核验与复核服务"` (`zh`), `"Услуги экспертной проверки"` (`ru`), `"Prüf- & Beratungsoptionen"` (`de`), `"Options d’audit & vérification"` (`fr`), `"Ver servicios de revisión"` (`es`).
   - **Action**: Rename to self-serve SaaS wording (e.g., `"View Pricing & Software Packs"` / `"查看定价与软件工具包"`) so reviewers do not assume human review/consulting is sold.
2. **`src/app/[locale]/contact/page.tsx` + `src/i18n/student-match.ts`**:
   - Supports `?service=application-writing` and `?service=school-selection` rendering `"Application writing support"`, `"Personalized school selection"`, and `"Request a quote for personalized school selection or application essay guidance."`
   - **Action**: Remove or disable the `application-writing` / `school-selection` service query copy during SaaS review so reviewers never flag essay-writing or admissions-consulting services.
3. **Orphaned human-service files (not currently rendered on public routes)**:
   - `src/components/features/CertaintyTiersSection.tsx`
   - `src/i18n/certainty-tiers.ts`
   - `src/lib/billing/certainty-tiers.ts` (`PADDLE_LINK_CERTAINTY_*` env vars)
   - `src/app/api/certainty/inquiry/route.ts`
   - **Action**: Leave all `PADDLE_LINK_CERTAINTY_*` env vars **unset**. Do not mount `CertaintyTiersSection` on public pages for the SaaS Paddle account.
4. **Unused Tier 3 strings / waitlist endpoint**:
   - `src/i18n/billing-playbook.ts` still defines unused `tier3SkuPolish` / `tier3SkuDiagnosis` strings (not rendered in `/pricing` or `PaywallPricingDrawer.tsx`).
   - `src/app/api/billing/waitlist/route.ts` accepts `tier3_doc_polish` / `tier3_1v1_diagnosis` (blocked from `/api/billing/checkout` with HTTP `409 waitlist_only`).
5. **`src/i18n/messages.ts` (Privacy Policy line 27)**:
   - Mentions `"If you request a consultation... Any paid services are quoted separately."`
   - **Action**: Tighten wording to reflect 100% self-serve SaaS digital passes when convenient.
6. **`src/i18n/contact-channels.ts`**:
   - Mentions WhatsApp in helper text even when `whatsappConfiguredDirect` is `false` (no link or placeholder number is rendered).
   - **Action**: Optionally gate the mention of WhatsApp behind `channels.whatsappConfiguredDirect` for strict consistency.

---

## 3. Product & Price Setup (Create in Both Sandbox and Live)

Create products in **Catalog → Products** with Tax Category: **Software as a Service (SaaS)** / **Standard digital goods**.

| SKU in Code | Env Var | Billing Type | Price | Notes |
| --- | --- | --- | --- | --- |
| `tier1_single_eval` | `PADDLE_PRICE_TIER1` | One-time | `$9.90 USD` (with optional localized prices: `¥69 CNY`, `€9.20 EUR`, `HK$78 HKD`) | Single-School Pack (180-day access · 1 cycle) |
| `tier2_season_pass` | `PADDLE_PRICE_TIER2` | One-time | `$29.00 USD` (with optional localized prices: `¥199 CNY`, `€27.00 EUR`, `HK$228 HKD` + PPP country overrides `$14.90–$19.00`) | 180-Day Season Pass (up to 5 Playbook schools) |
| `tier2_upgrade_from_t1` | `PADDLE_PRICE_TIER2_UPGRADE` | *(Not used by Paddle adapter)* | *(Dynamic flat discount)* | **Implementation note**: `src/lib/billing/paddle-provider.ts` maps `tier2_upgrade_from_t1` to `PADDLE_PRICE_TIER2` and automatically mints a single-use `POST /discounts` (`type: "flat"`, `usage_limit: 1`, `restrict_to: [PADDLE_PRICE_TIER2]`) for the unused Tier 1 net credit. You do **not** need to create a separate upgrade price ID in Paddle (nor set `PADDLE_PRICE_TIER2_UPGRADE`). |

Copy the resulting `pri_...` IDs into Vercel env vars.

---

## 4. Webhook Endpoint & Subscribed Events

In **Developer Tools → Notifications → New Destination**:

- **Destination URL**: `https://studyinchinaatlas.com/api/billing/webhook/paddle`
- **Description**: `Study in China Atlas Production Billing`
- **Signature Header**: `paddle-signature` (`ts=<unix>;h1=<hmac-sha256-hex>` signed over `${ts}:${rawBody}`, verified with constant-time comparison and 300s replay window in `verifyPaddleWebhookSignature`)
- **Required Events**:
  - `transaction.completed` — Grants `tier1_single` / `tier2_season` / `tier2_upgrade_from_t1` entitlements bound to `custom_data.subject`, marks upgrade credit consumed, or triggers automatic `POST /adjustments` full refund on concurrent duplicate-credit conflict.
  - `adjustment.created` — Handles `refund`, `credit`, `chargeback`, and `chargeback_warning` actions; revokes entitlements and triggers `suspended_clawback` when a credited Tier 1 order is refunded/disputed (works even when Paddle omits `custom_data`).
- Copy the notification destination's signing secret (`pdl_ntfset_...`) into `PADDLE_WEBHOOK_SECRET`.

---

## 5. Required Vercel Environment Variables

Set **Preview** to Sandbox credentials and **Production** to Live credentials. Never commit secret values to git.

| Variable | Environment | Required | Value / Notes |
| --- | --- | --- | --- |
| `BILLING_PROVIDER` | Preview & Production | Yes (recommended) | `paddle` |
| `PADDLE_ENV` | Preview / Production | Yes | `sandbox` in Preview; `production` in Production |
| `PADDLE_API_KEY` | Preview & Production | Yes | Server API key (`pdl_sdbx_apikey_...` / `pdl_live_apikey_...`) with permissions for Transactions, Discounts, Pricing Preview, and Adjustments (Refunds) |
| `NEXT_PUBLIC_PADDLE_CLIENT_TOKEN` | Preview & Production | Yes (for overlay checkout) | Client-side token (`test_...` / `live_...`). Note: `paddle-provider.ts` also accepts `PADDLE_CLIENT_TOKEN` as fallback, but `NEXT_PUBLIC_PADDLE_CLIENT_TOKEN` is canonical. |
| `PADDLE_WEBHOOK_SECRET` | Preview & Production | Yes | Signing secret (`pdl_ntfset_...`) from the matching Sandbox/Live destination |
| `PADDLE_PRICE_TIER1` | Preview & Production | Yes | `pri_...` for Single-School Pack (`$9.90`) |
| `PADDLE_PRICE_TIER2` | Preview & Production | Yes | `pri_...` for 180-Day Season Pass (`$29.00`) |
| `BILLING_MOCK_MODE` | Production | **Must be unset / `false`** | Never enable mock mode in production |
| `TURSO_DATABASE_URL` + `TURSO_AUTH_TOKEN` | Preview & Production | Yes (or `NEON_HTTP_URL` / `DATABASE_URL`) | Durable ledger for orders, entitlements, and webhook idempotency |
| `UPSTASH_REDIS_REST_URL` + `UPSTASH_REDIS_REST_TOKEN` | Preview & Production | Yes | Student sessions, entitlement cache/locks, and distributed rate limiting |
| `STUDENT_WORKSPACE_ENABLED` | Preview & Production | Yes | `true` |
| `STUDENT_WORKSPACE_SECRET` | Preview & Production | Yes | Random secret (`>= 32` chars); used for AES-256-GCM email encryption in webhooks |
| `RATE_LIMIT_SALT` | Preview & Production | Yes | Random secret (`>= 32` chars) |
| `NEXT_PUBLIC_SITE_URL` | Production | Yes | `https://studyinchinaatlas.com` |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Production | Optional | Defaults to `support@studyinchinaatlas.com` |
| `CREEM_API_KEY` | Production | **Remove after cutover** | Even if left behind, `PADDLE_API_KEY` now takes precedence over `CREEM_API_KEY` |
| `PADDLE_LINK_CERTAINTY_*` | Production | **Leave unset** | Unused SaaS-review-excluded human service links |

---

## 6. Sandbox → Production Cutover & Verification Commands

### A. Pre-cutover unit test verification (local worktree)
```powershell
npm exec vitest run tests/unit/paddle-provider-precedence.test.ts tests/unit/creem-billing-provider.test.ts tests/unit/sprint2-billing-paddle-ledger.test.ts
```

### B. Verify live billing configuration endpoint (non-secret status)
```powershell
curl.exe -sS https://studyinchinaatlas.com/api/billing/entitlements | ConvertFrom-Json | ConvertTo-Json -Depth 5
```
Expected in Production:
- `provider`: `"paddle"`
- `billing.configured`: `true`
- `billing.env`: `"production"` (`"sandbox"` on Preview)
- `billing.hasClientToken`: `true`
- `billing.ledgerKind`: `"turso"` or `"postgres_http"` (NOT `"memory"`)

### C. Verify webhook endpoint rejects unsigned / invalid signatures with HTTP 401
```powershell
curl.exe -i -sS -X POST https://studyinchinaatlas.com/api/billing/webhook/paddle `
  -H "Content-Type: application/json" `
  -d '{"event_id":"evt_probe","event_type":"transaction.completed","data":{}}'
```
Expected: `HTTP/1.1 401` with `{"error":"invalid_signature"}`.

### D. Verify pricing page renders HTTP 200 across locales with Paddle compliance copy
```powershell
foreach ($loc in 'en','zh','ru','de','fr','es') {
  $status = (Invoke-WebRequest -UseBasicParsing "https://studyinchinaatlas.com/$loc/pricing").StatusCode
  $body = (Invoke-WebRequest -UseBasicParsing "https://studyinchinaatlas.com/$loc/pricing").Content
  $hasEmail = $body -match 'support@studyinchinaatlas\.com'
  $hasPaddle = $body -match 'Paddle\.com'
  Write-Host "$loc -> HTTP $status | email=$hasEmail | paddleMoR=$hasPaddle"
}
```
Expected: all 6 locales return `HTTP 200 | email=True | paddleMoR=True`.

### E. End-to-end Sandbox smoke test before Live flip
1. Deploy Preview with `PADDLE_ENV=sandbox` and test credentials.
2. Sign in on Preview `/en/match` via 8-digit email OTP.
3. Click **Unlock 1-School Pack ($9.90)** → confirm Paddle.js overlay opens (Sandbox badge visible).
4. Complete payment using Paddle test card (`4242...`).
5. Confirm `transaction.completed` webhook returns `200` in Paddle Notification Logs and `/api/billing/entitlements` returns `tier: "tier1_single"`.
6. Upgrade to **180-Day Season Pass** → confirm single-use flat discount (`-$9.90`) is applied automatically and webhook upgrades entitlement to `tier2_season`.
7. Issue a Sandbox refund in Paddle Vendor Portal → confirm `adjustment.created` (`action: "refund"`) returns `200` and entitlement revokes (`suspended_clawback` / `otp_free`).
8. Switch Production Vercel env vars to Live credentials (`PADDLE_ENV=production`, `BILLING_PROVIDER=paddle`), redeploy, re-run checks B–D, and execute one low-cost live verification + immediate refund if desired.

### F. Clean rollback
- If Paddle Live experiences an outage during cutover, either set `BILLING_PROVIDER=creem` (only if an approved backup MoR exists) or remove `PADDLE_API_KEY` to return HTTP `503 billing_unavailable` cleanly (never enable `BILLING_MOCK_MODE=true` in Production).
