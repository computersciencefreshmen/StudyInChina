# Webmaster Verification & Search Indexing Status (`2026-12-08`)

- **Verification Window (UTC)**: `2026-12-08T03:35Z – 2026-12-08T03:45Z`
- **Primary Canonical Domain**: `https://studyinchinaatlas.com`
- **Legacy Deployment Alias**: `https://studyinchina.vercel.app`
- **Codebase Integration File**: `src/app/[locale]/layout.tsx` (lines `23–40`) & `src/lib/site.ts` (lines `5–20`)

---

## 1. Live Production & Webmaster Status Snapshot (`2026-12-08`)

| Check / Platform | Endpoint / Target | Status | Observed Evidence |
| :--- | :--- | :--- | :--- |
| **Live Production HTML** | `https://studyinchinaatlas.com/en` | `VERIFIED (HTTP 200)` | Rendered `<head>` currently contains **`0`** verification `<meta>` tags (`google-site-verification`, `msvalidate.01`, `yandex-verification` are not set in Vercel yet). |
| **Live Production Sitemap** | `https://studyinchinaatlas.com/sitemap.xml` | `VERIFIED (HTTP 200)` | `569,238` bytes. All `<loc>` entries resolve to `https://studyinchinaatlas.com/...`, confirming `NEXT_PUBLIC_SITE_URL=https://studyinchinaatlas.com` is already active in Vercel `production`. |
| **Live AI Digest** | `https://studyinchinaatlas.com/llms.txt` | `VERIFIED (HTTP 200)` | `3,922` bytes served cleanly. |
| **Vercel CLI Auth (Local)** | `$APPDATA/com.vercel.cli`, `$HOME/.vercel` | `AUTH_BLOCKED` | No active local Vercel session; env vars cannot be written from this workspace without user login. |
| **Google Search Console (GSC)** | `https://search.google.com/search-console/welcome` | `AUTH_BLOCKED` | Redirects to `accounts.google.com` Google Sign-In. Requires authenticated user Google account. |
| **Bing Webmaster Tools** | `https://www.bing.com/webmasters/about` | `AUTH_BLOCKED` | Requires authenticated Microsoft account Sign-In. |
| **Yandex Webmaster** | `https://webmaster.yandex.com/welcome/` | `AUTH_BLOCKED` | Requires authenticated Yandex ID Sign-In. |

### 1.1 Live Search Engine Indexation Probes (`2026-12-08`)

| Search Engine | Probe Method | Result | Urgent Finding |
| :--- | :--- | :--- | :--- |
| **Bing Search** | `https://www.bing.com/search?q=site%3Astudyinchinaatlas.com` | **`0` indexed pages** | Top results fell back to unrelated domains (`eltrade.hk`, `langchenco.com`). |
| **Yandex Search** | `https://yandex.com/search/?text=site%3Astudyinchinaatlas.com` | `BOT_CHECK` | Triggered Yandex SmartCaptcha. |
| **Google Web Search (Direct)** | `https://www.google.com/search?...` | `BOT_CHECK` | Triggered `https://www.google.com/sorry/index` unusual-traffic CAPTCHA. |
| **Google Grounding (`search_web` API)** | `15 / 15` baseline queries | **`0 / 15` `studyinchinaatlas.com`** | `studyinchina.vercel.app` surfaced on `Q05` (`4` links) and `Q15` (`2` links), while `studyinchinaatlas.com` had `0` direct citations. **Canonical domain consolidation + GSC submission is critical.** |

---

## 2. Environment Variable & Codebase Contract

### 2.1 Verification Meta Tags (`src/app/[locale]/layout.tsx`)

Verification `<meta>` tags are already wired into the Next.js App Router `metadata.verification` export in `src/app/[locale]/layout.tsx` (lines `23–40`):

| Vercel Environment Variable | Target Scope | Rendered HTML `<meta>` Tag | Current Production State (`2026-12-08`) |
| :--- | :--- | :--- | :--- |
| `NEXT_PUBLIC_SITE_URL` | `Production` | Sets `metadataBase` & `sitemap.xml` `<loc>` origin | **Configured** (`https://studyinchinaatlas.com` verified in live `sitemap.xml`) |
| `GOOGLE_SITE_VERIFICATION` | `Production` | `<meta name="google-site-verification" content="<token>" />` | **Unset** (`0` tags in live HTML) |
| `BING_SITE_VERIFICATION` | `Production` | `<meta name="msvalidate.01" content="<token>" />` | **Unset** (`0` tags in live HTML) |
| `YANDEX_SITE_VERIFICATION` | `Production` | `<meta name="yandex-verification" content="<token>" />` | **Unset** (`0` tags in live HTML) |

> **Important (`src/lib/site.ts`)**: `resolveSiteUrl()` falls back to `https://studyinchina.vercel.app` whenever `NEXT_PUBLIC_SITE_URL` is unset in `VERCEL_ENV === 'production'`. Because live `sitemap.xml` emits `https://studyinchinaatlas.com/...`, `NEXT_PUBLIC_SITE_URL` is confirmed active in `production`—do not remove or override it.

### 2.2 Canonical Consolidation Recommendation (`studyinchina.vercel.app` -> `studyinchinaatlas.com`)

Because Google Grounding (`Q05`, `Q15`) and Perplexity (`Q05`) still surface `https://studyinchina.vercel.app` alongside `https://studyinchinaatlas.com`:
- In **Vercel Project Settings -> Domains**, confirm `studyinchinaatlas.com` is the primary production domain and set `studyinchina.vercel.app` (and `www.studyinchinaatlas.com` if attached) to **Redirect (`301`/`308` Permanent) -> `https://studyinchinaatlas.com`** if not already configured.
- In **Google Search Console**, if `studyinchina.vercel.app` was previously verified, verify `https://studyinchinaatlas.com` and check **Settings -> Change of Address** (or confirm `308` redirects are active so Google consolidates link equity onto `studyinchinaatlas.com`).

---

## 3. Step-by-Step User Handoff Checklist

Because Google Search Console, Bing Webmaster Tools, Yandex Webmaster, and Vercel authentication require interactive human sign-in / 2FA, complete the steps below in order.

### Step 1: Retrieve the Three Verification Tokens

1. **Google Search Console** (`https://search.google.com/search-console`):
   - Sign in with your Google account -> **Add property** -> choose **URL prefix** (`https://studyinchinaatlas.com`) and/or **Domain** (`studyinchinaatlas.com` via DNS TXT).
   - For the HTML tag method, copy **only the token value** inside `content="..."` from `<meta name="google-site-verification" content="TOKEN_HERE" />`.
   - Save this token as `GOOGLE_SITE_VERIFICATION`.
2. **Bing Webmaster Tools** (`https://www.bing.com/webmasters`):
   - Sign in with your Microsoft account -> **Add your site** (`https://studyinchinaatlas.com`).
   - *(Shortcut)* If GSC is already verified under the same browser, you can also use **Import from Google Search Console**; still grab the **HTML Meta Tag** token so `msvalidate.01` remains permanently verified.
   - Copy **only the token value** inside `content="..."` from `<meta name="msvalidate.01" content="TOKEN_HERE" />`.
   - Save this token as `BING_SITE_VERIFICATION`.
3. **Yandex Webmaster** (`https://webmaster.yandex.com/`):
   - Sign in with your Yandex ID -> **Add site** (`https://studyinchinaatlas.com`).
   - Select the **Meta tag** verification tab and copy **only the token value** inside `content="..."` from `<meta name="yandex-verification" content="TOKEN_HERE" />`.
   - Save this token as `YANDEX_SITE_VERIFICATION`.

### Step 2: Set Production Environment Variables in Vercel

#### Option A — Vercel Dashboard
1. Open your project in Vercel Dashboard -> **Settings** -> **Environment Variables**.
2. Confirm `NEXT_PUBLIC_SITE_URL` = `https://studyinchinaatlas.com` is present for **Production**.
3. Add the 3 variables below targeting **Production** only:
   - `GOOGLE_SITE_VERIFICATION` = `<your-google-token>`
   - `BING_SITE_VERIFICATION` = `<your-bing-token>`
   - `YANDEX_SITE_VERIFICATION` = `<your-yandex-token>`

#### Option B — Vercel CLI (PowerShell 5.1)
```powershell
npx vercel login
npx vercel link
npx vercel env add GOOGLE_SITE_VERIFICATION production
npx vercel env add BING_SITE_VERIFICATION production
npx vercel env add YANDEX_SITE_VERIFICATION production
npx vercel env ls production
```

### Step 3: Redeploy & Verify Live Meta Tags

1. Trigger a fresh Production deployment (`npx vercel --prod` or **Deployments -> Redeploy** in Vercel Dashboard) so Next.js picks up the updated environment variables.
2. Run this PowerShell verification check to confirm all 3 `<meta>` tags, `sitemap.xml`, and Phase 2 collection routes are live:

```powershell
$html = (Invoke-WebRequest -Uri 'https://studyinchinaatlas.com/en' -UseBasicParsing).Content
'google-site-verification', 'msvalidate.01', 'yandex-verification' | ForEach-Object {
  $matched = [regex]::Match($html, "<meta[^>]+name=`"$_`"[^>]+content=`"([^`"]+)`"")
  if ($matched.Success) { "OK $_ = $($matched.Groups[1].Value)" } else { "MISSING $_" }
}

$sitemap = (Invoke-WebRequest -Uri 'https://studyinchinaatlas.com/sitemap.xml' -UseBasicParsing).Content
"Sitemap contains primary domain: $($sitemap -match 'https://studyinchinaatlas\.com/en/collections')"
```

### Step 4: Verify Ownership, Submit Sitemap & Request Indexing

Once Step 3 prints `OK` for all three `<meta>` tags:

1. Click **Verify** in **Google Search Console**, **Bing Webmaster Tools**, and **Yandex Webmaster**.
2. Submit the sitemap URL on **all three platforms**:
   - `https://studyinchinaatlas.com/sitemap.xml`
3. Use **URL Inspection -> Request Indexing** (GSC) and **URL Submission** (Bing / Yandex) for these priority URLs:

```text
https://studyinchinaatlas.com/en
https://studyinchinaatlas.com/zh
https://studyinchinaatlas.com/ru
https://studyinchinaatlas.com/en/match
https://studyinchinaatlas.com/zh/match
https://studyinchinaatlas.com/ru/match
https://studyinchinaatlas.com/en/collections
https://studyinchinaatlas.com/en/collections/english-taught-masters
https://studyinchinaatlas.com/en/collections/csc-scholarship-universities
https://studyinchinaatlas.com/en/collections/direct-application-vs-agencies
https://studyinchinaatlas.com/en/collections/top-study-cities
https://studyinchinaatlas.com/zh/collections
https://studyinchinaatlas.com/zh/collections/english-taught-masters
https://studyinchinaatlas.com/zh/collections/csc-scholarship-universities
https://studyinchinaatlas.com/zh/collections/direct-application-vs-agencies
https://studyinchinaatlas.com/zh/collections/top-study-cities
https://studyinchinaatlas.com/ru/collections
https://studyinchinaatlas.com/ru/collections/english-taught-masters
https://studyinchinaatlas.com/ru/collections/csc-scholarship-universities
https://studyinchinaatlas.com/ru/collections/direct-application-vs-agencies
https://studyinchinaatlas.com/ru/collections/top-study-cities
```

*(Note: Beta locales `de`, `fr`, `es` intentionally carry `noindex, follow` via `src/lib/site.ts` and are excluded from `sitemap.xml` — do not submit them for indexing.)*

---

## 4. Post-Verification Tracking Log (To Complete After User Handoff)

| Platform | Verification Status | Verification Date (UTC) | Sitemap Submitted (`sitemap.xml`) | Priority URLs Submitted | Indexed Pages (Day-7 / Day-30) |
| :--- | :--- | :--- | :---: | :---: | :--- |
| **Google Search Console** | `AUTH_BLOCKED` (pending user) | — | No | No | `0 / 15` Grounding (`2026-12-08`) |
| **Bing Webmaster Tools** | `AUTH_BLOCKED` (pending user) | — | No | No | `0` indexed (`2026-12-08`) |
| **Yandex Webmaster** | `AUTH_BLOCKED` (pending user) | — | No | No | `BOT_CHECK` (`2026-12-08`) |
