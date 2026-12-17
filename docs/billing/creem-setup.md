# Creem.io Payment Stack Setup & Go-Live Guide

Study in China Atlas supports **Creem.io** as a first-class Merchant of Record (`BILLING_PROVIDER=creem`), running alongside the existing Paddle adapter while sharing the same durable Turso/D1 order & entitlement ledger.

---

## 1. Pre-Created Agent Sandbox (Ready to Claim & Test)

A Creem Agent Sandbox store has already been provisioned and initialized with products and webhook registration (credentials are stored locally outside the repository in `C:\Users\Henry\.creem\sandbox.json` and `C:\Users\Henry\.creem\sandbox-setup.json` — never commit secrets to git):

- **Store ID**: `sto_7O1r5QY2UffCQyndy8akC3`
- **Tier 1 Product ID (`$9.90` Single-School Pack)**: `prod_7iqtv9g955ceXMMHKTnsvx`
- **Tier 2 Product ID (`$29.00` 180-Day Season Pass)**: `prod_22DT2HeDk36oFqC6gE4XLc`
- **Webhook Endpoint Registered**: `https://studyinchinaatlas.com/api/billing/webhook/creem` (`wh_test_3d5elvGwggmpe3spWlTyiJ`)
- **Claim URL**: <https://creem.io/claim> (valid until `2026-12-24T01:44:17.000Z`)

### How to Claim the Sandbox Store
1. Open <https://creem.io/claim> and sign in (if you have an invite code or new email, signing in creates your Creem account cleanly).
2. Paste the `claimToken` from `C:\Users\Henry\.creem\sandbox.json` (**do not** paste the token into any chat or public channel).
3. Complete the short store onboarding prompt (store name, category, country). Your existing `creem_test_` API key, products, and webhook keep working immediately after claiming.

---

## 2. Vercel Environment Variables

Configure these environment variables in Vercel Project Settings (`studyinchina`) for **Preview** (using `creem_test_...` sandbox keys) and **Production** (using `creem_...` live keys after KYB/KYC approval):

| Variable | Required | Example / Notes |
| --- | --- | --- |
| `BILLING_PROVIDER` | Yes | Set to `creem` (auto-selected when `CREEM_API_KEY` is present; explicit `creem` recommended). |
| `CREEM_API_KEY` | Yes | Test: `creem_test_...` (from `sandbox.json` `apiKey`); Live: `creem_...` from Creem Dashboard -> Settings -> API Keys. |
| `CREEM_WEBHOOK_SECRET` | Yes | Webhook signing secret from `sandbox-setup.json` (`webhookSecret`) or Creem Dashboard -> Developers -> Webhooks. |
| `CREEM_PRODUCT_TIER1` | Yes | Product ID for `$9.90` Single-School Pack (test: `prod_7iqtv9g955ceXMMHKTnsvx`). |
| `CREEM_PRODUCT_TIER2` | Yes | Product ID for `$29.00` 180-Day Season Pass (test: `prod_22DT2HeDk36oFqC6gE4XLc`). |
| `CREEM_PRODUCT_TIER2_UPGRADE` | Optional | Optional dedicated upgrade SKU product ID. If omitted, `/api/billing/checkout` automatically mints a single-use fixed Creem discount code (`type: "fixed"`, `duration: "once"`) for unused Tier 1 upgrade credit. |
| `CREEM_ENV` | Optional | `test` or `production`. Automatically inferred from `creem_test_` vs `creem_` API key prefix when omitted. |

Ensure database variables (`TURSO_DATABASE_URL` + `TURSO_AUTH_TOKEN`, or `DATABASE_URL`) and student auth variables (`STUDENT_WORKSPACE_ENABLED=true`, `STUDENT_WORKSPACE_SECRET`, etc.) are also configured so webhooks persist entitlements durably.

---

## 3. Webhook Configuration

- **Endpoint URL**: `https://studyinchinaatlas.com/api/billing/webhook/creem`
- **Signature Header**: `creem-signature` (bare hex HMAC-SHA256 over the raw HTTP request body)
- **Subscribed Events**:
  - `checkout.completed` — Grants `tier1_single` / `tier2_season` / `tier2_upgrade_from_t1` entitlements, marks upgrade credit consumed, or triggers automatic `/v1/refunds` rollback on concurrent duplicate-credit conflict.
  - `refund.created` — Marks order `refunded` and revokes/claws back entitlement (`suspended_clawback` when applicable).
  - `dispute.created` — Marks order `disputed` and suspends entitlement (`suspended_clawback`).
- **Local Development Forwarding**:
  ```bash
  creem listen --forward-to http://localhost:3000/api/billing/webhook/creem --events checkout.completed,refund.created,dispute.created
  ```

---

## 4. Going Live & Creem Compliance Guardrails

1. **Account Verification (KYC / KYB)**: In the Creem Dashboard, go to **Balances -> Payout Account** to submit identity (KYC) or company (KYB) verification and product details. Once approved, create your Live Tier 1 & Tier 2 products (`tax_category: "saas"`, prices in cents: `990` and `2900`), register the production webhook in Live mode, and update Vercel Production env vars.
2. **Product Category Guardrails**:
   - The self-serve software/SaaS tools (`$9.90 Single-School Pack` and `$29.00 180-Day Season Pass`) are standard SaaS / digital products.
   - If you later put human consulting / review services (`$49 Shortlist Audit`, `$79 Eligibility Map`, `$99 Document Audit`, `$699–$999 Coaching`) through Creem checkout instead of inquiry/waitlist, Creem classifies consulting/coaching services as **"Supported with guardrails"** — email `support@creem.io` before going live with service SKUs so they enable the right guardrails on your account.
3. **Rollback Switch**: Paddle routes (`/api/billing/webhook/paddle`) remain intact. Switching `BILLING_PROVIDER=paddle` in Vercel instantly reverts checkout routing without code changes.
