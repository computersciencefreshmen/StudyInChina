# Day-0 SEO & GEO Baseline Scorecard (2026-12-08)

- **Evaluation Window (UTC)**: `2026-12-08T03:35Z – 2026-12-08T03:45Z`
- **Primary Domain Evaluated**: `https://studyinchinaatlas.com` (legacy Vercel alias: `https://studyinchina.vercel.app`)
- **Query Suite**: `15` queries (`Q01–Q10` core multilingual queries across `en`, `ru`, `zh`; `Q11–Q15` agency-comparison & domain-indexation queries)
- **Platforms Probed**:
  1. **Perplexity** (`https://www.perplexity.ai/`, unauthenticated web search)
  2. **Google AI Overview / Google Grounding Search** (direct `google.com/search` + Google Grounding `search_web` API)
  3. **ChatGPT Search** (`https://chatgpt.com/`)
  4. **Claude** (`https://claude.ai/`)

> **Evidence Integrity Policy**: Every status, session URL, competitor domain, and citation record below comes directly from empirical probes executed on `2026-12-08`. Blocked platforms are explicitly labeled `AUTH_BLOCKED` or `BOT_CHECK` and are never guessed or extrapolated.

---

## 1. Executive Day-0 Summary & KPI Baseline

### 1.1 Platform Probe Status

| Platform | Probe Method | Day-0 Status | Queries Executed | Atlas Cited (`studyinchinaatlas.com`) | Notes & Block Details |
| :--- | :--- | :--- | :---: | :---: | :--- |
| **Perplexity** | Unauthenticated Web Search | `OBSERVED` | `15 / 15` | `2 / 15` (`Q05`, `Q15`) | `Q02`, `Q07`, `Q11`, `Q14` hit initial anonymous rate-limit (`Sign up and repeat your request`) and succeeded cleanly on retry. |
| **Google Grounding Search** | `search_web` Grounding API | `OBSERVED` | `15 / 15` | `0 / 15` direct (`2 / 15` alias `studyinchina.vercel.app` on `Q05`, `Q15`) | Direct `https://www.google.com/search` triggered `BOT_CHECK` (`/sorry/index` unusual-traffic CAPTCHA); Grounding API ran all `15 / 15` queries cleanly. |
| **ChatGPT Search** | `https://chatgpt.com/` | `BOT_CHECK / REGION_BLOCKED` | `0 / 15` | `N/A (blocked)` | HTTP `403` Cloudflare / VPN block (`IP: 42.200.6.36 \| Ray ID: a668bae24b319cac`). Requires user browser verification from non-blocked network / signed-in session. |
| **Claude** | `https://claude.ai/` | `AUTH_BLOCKED / REGION_BLOCKED` | `0 / 15` | `N/A (blocked)` | Redirected to `https://claude.com/app-unavailable-in-region#_` (HTTP `200`, region unavailable) + login required. |

### 1.2 Day-0 KPI Baseline vs. Day-30 / Day-90 Targets

| KPI Metric | Day-0 Baseline (`2026-12-08`) | Day-30 Target | Day-90 Target |
| :--- | :--- | :--- | :--- |
| **Perplexity Citation Rate — Overall (`Q01–Q15`)** | **`2 / 15` (`13.3%`)** (`Q05`, `Q15`) | `>= 5 / 15` (`33%`) | `>= 8 / 15` (`53%`) |
| **Perplexity Citation Rate — Core Queries (`Q01–Q10`)** | **`1 / 10` (`10.0%`)** (`Q05` brand only) | `>= 3 / 10` (`30%`) | `>= 5 / 10` (`50%`) |
| **Perplexity Citation Rate — Non-Brand Discovery (`Q01–Q04, Q06–Q14`)** | **`0 / 13` (`0.0%`)** | `>= 3 / 13` (`23%`) | `>= 6 / 13` (`46%`) |
| **Google Grounding — `studyinchinaatlas.com` Primary Domain Citations (`Q01–Q15`)** | **`0 / 15` (`0.0%`)** (`studyinchina.vercel.app` cited on `Q05`, `Q15`) | `2 / 2` brand/domain (`studyinchinaatlas.com`) + `>= 2 / 13` non-brand | `>= 5 / 13` non-brand |
| **Bing Indexation (`site:studyinchinaatlas.com`)** | **`0` indexed pages** (fell back to unrelated domains) | `>= 50` indexed pages | `>= 250` indexed pages |
| **ChatGPT Search & Claude Coverage** | `0 / 15` (`BOT_CHECK` / `AUTH_BLOCKED`) | `15 / 15` user-verified baseline + Day-30 rerun | `>= 30%` non-brand citation share |

### 1.3 Key Day-0 Diagnostic Findings

1. **Zero Non-Brand Discovery Visibility (`0 / 13` on both Perplexity and Google Grounding)**:
   - Commercial agencies and multi-school aggregators (`china-admissions.com`, `cucas.cn` / `help.cucas.cn`, `globaladmissions.com`, `at0086.com` / `cuac.at0086.com`, `study-abroad.org`, `china.lidoedu.com`, `daadscholarship.com`, `studyu.org`, `unipage.net`) dominate all non-brand comparison, tuition, deadline, and scholarship queries alongside university `.edu.cn` pages.
   - **Action**: Phase 2 comparison landing pages under `/[locale]/collections/*` (with citation-ready 100-word lead summaries, structured HTML comparison tables, `CollectionPage` + `ItemList` + `FAQPage` JSON-LD, and `/llms.txt` discovery links) directly fill these exact query gaps.
2. **Urgent Primary-Domain Split in Google (`studyinchina.vercel.app` vs. `studyinchinaatlas.com`)**:
   - On `Q05` (brand review) and `Q15` (`site:studyinchinaatlas.com`), Google Grounding cited `studyinchina.vercel.app` (`4` links on `Q05`, `2` links on `Q15`) while `studyinchinaatlas.com` received **`0 / 15`** direct citations.
   - Conversely, Perplexity already indexes `studyinchinaatlas.com` (`10 / 10` URLs on `Q15`, plus `3` URLs on `Q05`), though `Q05` still mixes `studyinchinaatlas.com`, `studyinchina.vercel.app`, `github.com`, a third-party lookalike (`studychinaatlas.com`), and unrelated medical results (`pmc.ncbi.nlm.nih.gov` on "atlas fracture").
   - **Action**: Complete Google Search Console, Bing, and Yandex verification for `https://studyinchinaatlas.com` (`docs/seo-geo/webmaster-indexing-status.md`), submit `https://studyinchinaatlas.com/sitemap.xml`, and configure a `301`/`308` domain redirect from `studyinchina.vercel.app` to `https://studyinchinaatlas.com` in Vercel.
3. **Cached Program Count Discrepancy Observed in Perplexity `Q15`**:
   - Perplexity's `Q15` summary still referenced `"23,324 programs"` from older/cached index snippets, whereas the live reviewed catalog release (`2026-12-05`) carries `285` universities, `135` reviewed detailed programs (`151` admission cycles), `43` verified scholarships, `65` cities, and `1,368` official sources. Re-indexing via GSC/Bing and `/llms.txt` + Phase 2 collection pages will refresh engine snippets.

---

## 2. Full 15-Query × 4-Platform Baseline Matrix (`2026-12-08`)

> **Timestamp**: All Perplexity and Google Grounding probes were executed on `2026-12-08` between `03:35Z` and `03:45Z UTC`.  
> **Platform Legend**:
> - **PPLX**: Perplexity (`https://www.perplexity.ai/`)
> - **G-GRND**: Google Grounding Search (`search_web` API); direct `google.com/search` returned `BOT_CHECK` (`/sorry/index` CAPTCHA)
> - **CGPT**: ChatGPT Search (`BOT_CHECK / REGION_BLOCKED`, HTTP `403`, Ray ID `a668bae24b319cac`)
> - **CLDE**: Claude (`AUTH_BLOCKED / REGION_BLOCKED`, redirected to `claude.com/app-unavailable-in-region#_`)

### 2.1 High-Level Matrix Summary

| ID | Locale | Category | Query (Short Label) | PPLX (`OBSERVED`) | G-GRND (`OBSERVED`)* | CGPT | CLDE | Mapped Phase 2 / Atlas Target Route |
| :---: | :---: | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Q01** | `en` | Core | English-taught master's deadlines without agents | **No** (`10` citations) | **No** (`11` domains) | `BOT_CHECK` | `AUTH_BLOCKED` | `/en/collections/english-taught-masters` |
| **Q02** | `en` | Core | Application portal vs independent university directory | **No** (retry `10` citations) | **No** (`5` domains) | `BOT_CHECK` | `AUTH_BLOCKED` | `/en/collections/direct-application-vs-agencies` |
| **Q03** | `en` | Core | Match CV to Chinese universities offering CSC scholarship | **No** (`10` citations) | **No** (`6` domains) | `BOT_CHECK` | `AUTH_BLOCKED` | `/en/collections/csc-scholarship-universities` + `/en/match` |
| **Q04** | `en` | Core | Tsinghua vs PKU vs SJTU CS Master's tuition & deadline | **No** (`20` citations) | **No** (`7` domains) | `BOT_CHECK` | `AUTH_BLOCKED` | `/en/collections/english-taught-masters` |
| **Q05** | `en` | Core (Brand) | Study in China Atlas review or reliability | **Yes — URL** (`3` primary + `2` alias) | **No** (`studyinchina.vercel.app` only) | `BOT_CHECK` | `AUTH_BLOCKED` | `/en/about`, `/en/data-policy`, `/en/collections/direct-application-vs-agencies` |
| **Q06** | `en` | Core | Documents needed for JW202 / X1 student visa 2027 | **No** (`9` citations) | **No** (`10` domains) | `BOT_CHECK` | `AUTH_BLOCKED` | `/en/guides/visa-and-arrival` + `/en/guides/application-documents` |
| **Q07** | `en` | Core | Universities offering bilingual / English-taught AI master's | **No** (retry `10` citations) | **No** (`9` domains) | `BOT_CHECK` | `AUTH_BLOCKED` | `/en/collections/english-taught-masters` |
| **Q08** | `en` | Core | Cost of living and dorm reality: Beijing vs Hangzhou | **No** (`10` citations) | **No** (`10` domains) | `BOT_CHECK` | `AUTH_BLOCKED` | `/en/collections/top-study-cities` |
| **Q09** | `ru` | Core (RU) | Обучение в Китае на английском языке магистратура стипендии | **No** (`10` citations) | **No** (`13` domains) | `BOT_CHECK` | `AUTH_BLOCKED` | `/ru/collections/english-taught-masters` + `/ru/collections/csc-scholarship-universities` |
| **Q10** | `zh` | Core (ZH) | 中国高校全英文硕士奖学金截止日期查询 | **No** (`10` citations) | **No** (`7` domains) | `BOT_CHECK` | `AUTH_BLOCKED` | `/zh/collections/english-taught-masters` + `/zh/collections/csc-scholarship-universities` |
| **Q11** | `en` | Agency Gap | CUCAS vs Study in China direct university application fees | **No** (retry `10` citations) | **No** (`3` domains) | `BOT_CHECK` | `AUTH_BLOCKED` | `/en/collections/direct-application-vs-agencies` |
| **Q12** | `en` | Agency Gap | China Admissions vs applying directly to Chinese universities | **No** (`15` citations) | **No** (`6` domains) | `BOT_CHECK` | `AUTH_BLOCKED` | `/en/collections/direct-application-vs-agencies` |
| **Q13** | `en` | Agency Gap | AT0086 study in China agency fees vs official portal | **No** (`10` citations) | **No** (`5` domains) | `BOT_CHECK` | `AUTH_BLOCKED` | `/en/collections/direct-application-vs-agencies` |
| **Q14** | `en` | Agency Gap | English-taught master's in China 2027 tuition deadlines CSC | **No** (retry `10` citations) | **No** (`11` domains) | `BOT_CHECK` | `AUTH_BLOCKED` | `/en/collections/english-taught-masters` + `/en/collections/csc-scholarship-universities` |
| **Q15** | `en` | Brand/Domain | `site:studyinchinaatlas.com` | **Yes — URL** (`10 / 10` primary URLs) | **No** (`0` primary; `2` `studyinchina.vercel.app`) | `BOT_CHECK` | `AUTH_BLOCKED` | `/en/collections` + Webmaster `sitemap.xml` indexing |

*\*Direct Google Web Search (`google.com/search`) returned `BOT_CHECK` (`/sorry/index` CAPTCHA); Google Grounding Search (`search_web` API) is `OBSERVED` across all 15 queries.*

---

### 2.2 Per-Query Detailed Evidence & Competitor Citations

#### Q01 — `Best websites to check Chinese university English-taught master's deadlines without agents` (`en`, Core)
- **UTC Timestamp**: `2026-12-08T03:38Z`
- **Perplexity (`OBSERVED`)**:
  - **Session URL**: `https://www.perplexity.ai/session/ed9aa868-46c0-441c-bdd4-1293b6547c06`
  - **Atlas Cited**: `No` (`0 / 10`)
  - **Top Cited Domains & URLs**:
    - `study-abroad.org` — `https://www.study-abroad.org/blog/cn-application-guide/`
    - `csca.app` — `https://csca.app/en/timeline/english-taught`
    - `china.lidoedu.com` — `https://china.lidoedu.com/deadlines`
    - `china-admissions.com` — `https://www.china-admissions.com/study-a-masters-degree-in-china/`, `https://www.china-admissions.com/support/how-to-apply/`, `https://www.china-admissions.com/support/faq-choose-programs/`
    - `gsscholarships.com` — `https://gsscholarships.com/list-of-chinese-universities-with-open-admissions-for-2027-apply-now/`
    - `english.dhu.edu.cn` — `https://english.dhu.edu.cn/2021/0823/c5219a285015/page.psp`, `https://english.dhu.edu.cn/_t1264/2021/0823/c5219a285015/page.psp`
    - `chinaunistudy.com` — `https://chinaunistudy.com/archives/1893`
    - *(Answer text also highlights CUCAS `cucas.edu.cn` and CSC `campuschina.org`)*
- **Google Grounding (`OBSERVED`) / Direct Search (`BOT_CHECK`)**:
  - **Atlas Cited**: `No`
  - **Cited Domains**: `campuschina.org`, `tsinghua.edu.cn`, `ruc.edu.cn`, `sicas.cn`, `lidoedu.com`, `chinastudypass.com`, `china-admissions.com`, `wentchina.com`, `cucas.cn`, `studyinchina.academy`, `crosslineedu.com`
- **ChatGPT Search**: `BOT_CHECK / REGION_BLOCKED` (`N/A`)
- **Claude**: `AUTH_BLOCKED / REGION_BLOCKED` (`N/A`)
- **Citation Gap & Phase 2 Target**: Needs a structured, date-verified English-taught Master's comparison table with direct university portals (`0%` agency commission) on `/en/collections/english-taught-masters`.

#### Q02 — `Study in China application portal vs independent university directory` (`en`, Core)
- **UTC Timestamp**: `2026-12-08T03:38Z` (initial rate-limited) -> `2026-12-08T03:40Z` (retry succeeded)
- **Perplexity (`OBSERVED`, Retry)**:
  - **Initial Rate-Limited Session**: `https://www.perplexity.ai/session/2cbbf647-bdea-4816-82ee-750e5a0b32b8` (`"Sign up and repeat your request"`, `0` citations)
  - **Retry Session URL**: `https://www.perplexity.ai/session/6855bebf-4d09-43e1-a683-3d053afcb057`
  - **Atlas Cited**: `No` (`0 / 10`)
  - **Top Cited Domains & URLs**:
    - `universitiesinchina.org` — `https://universitiesinchina.org/about/`
    - `studyinchina.lt` — `https://studyinchina.lt/apply`
    - `china-admissions.com` — `https://www.china-admissions.com/support/`, `https://www.china-admissions.com/support/how-to-apply/`
    - `theuniversityprofiles.com` — `https://theuniversityprofiles.com/apply/china/`
    - `study-abroad.org` — `https://www.study-abroad.org/blog/cn-application-guide/`, `https://www.study-abroad.org/zh-hans/study-in-china/admissions-and-application/`
    - `apply.studyinchina.edu.cn` — `https://apply.studyinchina.edu.cn/portalCtrl.do?help`
    - `cernet.edu.cn` — `https://www.cernet.edu.cn/html/e/studyinchina.html`
    - `feature.cucas.cn` — `https://feature.cucas.cn/why_cucas/reasons/detail/4`
- **Google Grounding (`OBSERVED`) / Direct Search (`BOT_CHECK`)**:
  - **Query Note**: Google Grounding ran `"Study in China application portal vs independent university directory CUCAS China Admissions"`.
  - **Atlas Cited**: `No`
  - **Cited Domains**: `study-abroad.org`, `scribd.com`, `cucas.cn`, `reddit.com`, `youtube.com`
- **ChatGPT Search**: `BOT_CHECK / REGION_BLOCKED` (`N/A`)
- **Claude**: `AUTH_BLOCKED / REGION_BLOCKED` (`N/A`)
- **Citation Gap & Phase 2 Target**: Direct comparison of official university portals vs. commercial aggregators vs. independent source-verified directories on `/en/collections/direct-application-vs-agencies`.

#### Q03 — `How to match my CV to Chinese universities offering CSC scholarship` (`en`, Core)
- **UTC Timestamp**: `2026-12-08T03:38Z`
- **Perplexity (`OBSERVED`)**:
  - **Session URL**: `https://www.perplexity.ai/session/19a56d0b-6e77-47ed-9e8f-0e1fe171df60`
  - **Atlas Cited**: `No` (`0 / 10`)
  - **Top Cited Domains & URLs**:
    - `mk.china-embassy.gov.cn` — `https://mk.china-embassy.gov.cn/eng/dshdsgxx/202512/P020251202147885767342.docx`
    - `cscguideofficials.com` — `https://cscguideofficials.com/how-to-make-cv-for-acceptance-letter-updated/`
    - `wimstudyabroad.com` — `https://wimstudyabroad.com/how-to-prepare-a-professional-cv-for-china-scholarship-2027-intake/`
    - `china-admissions.com` — `https://www.china-admissions.com/blog/how-to-write-a-cv-for-chinese-universities/`
    - `to.china-embassy.gov.cn`, `ki.china-embassy.gov.cn`, `no.china-embassy.gov.cn`, `cl.china-embassy.gov.cn`
    - `enghunan.gov.cn`, `english.shanghai.gov.cn`
    - *(Answer text also references `campuschina.org/universities/index.html`)*
- **Google Grounding (`OBSERVED`) / Direct Search (`BOT_CHECK`)**:
  - **Atlas Cited**: `No`
  - **Cited Domains**: `youtube.com`, `wimstudyabroad.com`, `chinesescholarshipcouncil.com`, `cscguideofficials.com`, `scribd.com`, `birmingham.ac.uk`
- **ChatGPT Search**: `BOT_CHECK / REGION_BLOCKED` (`N/A`)
- **Claude**: `AUTH_BLOCKED / REGION_BLOCKED` (`N/A`)
- **Citation Gap & Phase 2 Target**: `/en/collections/csc-scholarship-universities` + `/en/match` (on-device CV parsing + CSC route & university comparison).

#### Q04 — `Tsinghua vs PKU vs SJTU English-taught Computer Science Master's tuition and deadline` (`en`, Core)
- **UTC Timestamp**: `2026-12-08T03:38Z`
- **Perplexity (`OBSERVED`)**:
  - **Session URL**: `https://www.perplexity.ai/session/a78c0bac-2cb9-4d68-8de1-2c1d6d7a9538`
  - **Atlas Cited**: `No` (`0 / 20`)
  - **Top Cited Domains & URLs**:
    - `ac.cs.tsinghua.edu.cn` — `https://ac.cs.tsinghua.edu.cn/application.html`
    - `cs.pku.edu.cn` — `https://cs.pku.edu.cn/info/1179/6770.htm`, `https://cs.pku.edu.cn/info/1179/4130.htm`
    - `en.sjtu.edu.cn` — `https://en.sjtu.edu.cn/study-sjtu/prospective/degree-programs/268`
    - `apply.china-admissions.com` — `https://apply.china-admissions.com/advanced-computing-at-tsinghua-university/d/pMTHUE500/`, `https://apply.china-admissions.com/masters-computer-science-and-technology-at-shanghai-jiao-tong-university/d/pMSJTPZE0/`
    - `globaladmissions.com` — `https://www.globaladmissions.com/program/advanced-computing/pMTHUE500`, `https://www.globaladmissions.com/program/masters-in-computer-science/pMPKU3LY0`
    - `sjtu.cucas.cn` — `https://sjtu.cucas.cn/program/Computer-Science-and-Technology-School-of-Computer-Science--46002.html`, `https://sjtu.cucas.cn/program/Computer-Science-and-Technology-46060.html`
    - `yz.tsinghua.edu.cn`, `isd.pku.edu.cn`, `admission.pkusz.edu.cn`, `okakaye.com`, `greatwall.co.id`, `studyatchina.com`
- **Google Grounding (`OBSERVED`) / Direct Search (`BOT_CHECK`)**:
  - **Query Note**: Google Grounding ran `"Tsinghua vs PKU vs SJTU English-taught Computer Science Master's tuition and deadline 2027"`.
  - **Atlas Cited**: `No`
  - **Cited Domains**: `globaladmissions.com`, `studyu.org`, `tsinghua.edu.cn`, `pku.edu.cn`, `okakaye.com`, `admissions.cn`, `sjtu.edu.cn`
- **ChatGPT Search**: `BOT_CHECK / REGION_BLOCKED` (`N/A`)
- **Claude**: `AUTH_BLOCKED / REGION_BLOCKED` (`N/A`)
- **Citation Gap & Phase 2 Target**: Side-by-side HTML comparison table of reviewed CS/AI English-taught Master's tuition, cycle status, and official source links on `/en/collections/english-taught-masters`.

#### Q05 — `Study in China Atlas review or reliability` (`en`, Core — Brand)
- **UTC Timestamp**: `2026-12-08T03:38Z`
- **Perplexity (`OBSERVED`)**:
  - **Session URL**: `https://www.perplexity.ai/session/ed123fc0-8783-485c-aba5-a36768a26c54`
  - **Atlas Cited**: **`Yes — URL`** (`3` primary domain URLs + `2` Vercel alias URLs + GitHub repo out of `10` citations)
  - **Cited Atlas URLs**:
    - `https://studyinchinaatlas.com/en/disclaimer`
    - `https://studyinchinaatlas.com/en/data-policy`
    - `https://studyinchinaatlas.com/en/updates`
    - `https://studyinchina.vercel.app/en`
    - `https://studyinchina.vercel.app/en/guides/choose-a-program`
    - `https://github.com/computersciencefreshmen/StudyInChina`
  - **Other Cited Domains (Disambiguation Risk)**:
    - `studychinaatlas.com` — `https://studychinaatlas.com/about/` (lookalike third-party site)
    - `pmc.ncbi.nlm.nih.gov` — `https://pmc.ncbi.nlm.nih.gov/articles/PMC11895109/` (medical "atlas fracture" paper)
    - `asianspinejournal.org` — `https://www.asianspinejournal.org/journal/view.php?number=1708`
- **Google Grounding (`OBSERVED`) / Direct Search (`BOT_CHECK`)**:
  - **Query Note**: Google Grounding ran `'Study in China Atlas review or reliability site:studyinchinaatlas.com OR "Study in China Atlas"'`.
  - **Atlas Cited**: **`No` direct `studyinchinaatlas.com`** (`4` grounding links to `studyinchina.vercel.app` alias only).
- **ChatGPT Search**: `BOT_CHECK / REGION_BLOCKED` (`N/A`)
- **Claude**: `AUTH_BLOCKED / REGION_BLOCKED` (`N/A`)
- **Citation Gap & Phase 2 Target**: Consolidate canonical domain authority from `studyinchina.vercel.app` -> `studyinchinaatlas.com` via GSC + `301` redirect, and reinforce transparent verification methodology on `/en/collections/direct-application-vs-agencies` + `/en/about` + `/en/data-policy`.

#### Q06 — `What documents are needed for JW202 / X1 student visa in China 2027` (`en`, Core)
- **UTC Timestamp**: `2026-12-08T03:38Z`
- **Perplexity (`OBSERVED`)**:
  - **Session URL**: `https://www.perplexity.ai/session/90830de6-6e61-49ae-a367-e5b1fbefb11e`
  - **Atlas Cited**: `No` (`0 / 9`)
  - **Top Cited Domains & URLs**:
    - `visaforchina.cn` — `https://www.visaforchina.cn/HAG4_EN/qianzhengyewu/jichuzhishi/banliliucheng/552367648088920072.html`, `https://bio.visaforchina.cn/CAI4_EN/qianzhengyewu/jichuzhishi/banliliucheng/553119309560418320.html`, `https://bio.visaforchina.cn/MOW4_RU/qianzhengyewu/jichuzhishi/banliliucheng/552382909407957007.html`
    - `english.beijing.gov.cn` — `https://english.beijing.gov.cn/studyinginbeijing/visaapplications/202306/t20230614_3134241.html`
    - `french.beijing.gov.cn` — `https://french.beijing.gov.cn/studyinginbeijing/visaapplications/202306/t20230626_3146191.html`
    - `chinaunipath.com` — `https://chinaunipath.com/blog/china-student-visa-x1-x2-2027-jw202-residence-permit`
    - `fj.china-embassy.gov.cn`, `istanbul.china-consulate.gov.cn`, `rw.china-embassy.gov.cn`
- **Google Grounding (`OBSERVED`) / Direct Search (`BOT_CHECK`)**:
  - **Atlas Cited**: `No`
  - **Cited Domains**: `chinaunipath.com`, `getmypassports.com`, `cuhk.edu.cn`, `hkust-gz.edu.cn`, `china-admissions.com`, `china-embassy.gov.cn`, `visaforchina.cn`, `visarite.com`, `educations.com`, `beijing.gov.cn`
- **ChatGPT Search**: `BOT_CHECK / REGION_BLOCKED` (`N/A`)
- **Claude**: `AUTH_BLOCKED / REGION_BLOCKED` (`N/A`)
- **Citation Gap & Phase 2 Target**: Existing `/en/guides/visa-and-arrival` and `/en/guides/application-documents` need richer 2027 JW202/X1 checklist structured FAQ / consular links (Phase 3 guide enrichment).

#### Q07 — `Universities in China offering bilingual or English-taught AI master's programs` (`en`, Core)
- **UTC Timestamp**: `2026-12-08T03:39Z` (initial rate-limited) -> `2026-12-08T03:41Z` (retry succeeded)
- **Perplexity (`OBSERVED`, Retry)**:
  - **Initial Rate-Limited Session**: `https://www.perplexity.ai/session/1b0f786a-b39f-4b69-bc5e-6a12570ca94d` (`0` citations)
  - **Retry Session URL**: `https://www.perplexity.ai/session/5d15671f-4feb-4aa8-be04-cefc5dfa6ac1`
  - **Atlas Cited**: `No` (`0 / 10`)
  - **Top Cited Domains & URLs**:
    - `sigs.tsinghua.edu.cn` — `https://www.sigs.tsinghua.edu.cn/en/2026/1009/c7587a293697/page.htm`
    - `globaladmissions.com` — `https://www.globaladmissions.com/programs/china/artificial-intelligence/masters`, `https://www.globaladmissions.com/program/masters-artificial-intelligence/pMSWJ4G50`
    - `studycn.com.cn` — `https://www.studycn.com.cn/top-10-chinese-universities-for-artificial-intelligence-research-in-2025/`
    - `reddit.com` — `https://www.reddit.com/r/ChinaLiuXueSheng/comments/1p4fr3v/englishtaught_aiml_masters_programs_in_china/`
    - `eduexpressint.com`, `bw.china-embassy.gov.cn`, `erd.gov.lk`, `unipanda.ru`, `findinguni.com`
- **Google Grounding (`OBSERVED`) / Direct Search (`BOT_CHECK`)**:
  - **Atlas Cited**: `No`
  - **Cited Domains**: `studyinchina.com.de`, `studyingba.com`, `topunicn.com`, `tsinghua.edu.cn`, `cuhk.edu.cn`, `educations.com`, `china-admissions.com`, `govmu.org`, `chuhai.edu.hk`
- **ChatGPT Search**: `BOT_CHECK / REGION_BLOCKED` (`N/A`)
- **Claude**: `AUTH_BLOCKED / REGION_BLOCKED` (`N/A`)
- **Citation Gap & Phase 2 Target**: `/en/collections/english-taught-masters` highlights verified AI/Data Science/CS English-taught Master's (e.g., HKBU MSc AI & Digital Media, HK PolyU MSc Data Science & Analytics, Donghua CS/ICT, XJTU engineering tracks) with direct official source attribution.

#### Q08 — `Cost of living and dorm reality for international students in Beijing vs Hangzhou` (`en`, Core)
- **UTC Timestamp**: `2026-12-08T03:39Z`
- **Perplexity (`OBSERVED`)**:
  - **Session URL**: `https://www.perplexity.ai/session/f4721af6-7a5d-4f1d-a998-f5b14b56c255`
  - **Atlas Cited**: `No` (`0 / 10`)
  - **Top Cited Domains & URLs**:
    - `edutourchina.com` — `https://www.edutourchina.com/campus-life/`, `https://www.edutourchina.com/cities/hangzhou/`
    - `numbeo.com` — `https://www.numbeo.com/cost-of-living/compare_cities.jsp?country1=China&city1=Hangzhou&country2=China&city2=Beijing`
    - `cscpath.com` — `https://cscpath.com/blog/living-in-hangzhou-international-student`
    - `studyinchina.nl` — `https://studyinchina.nl/accommodation`
    - `studyinchina.academy` — `https://studyinchina.academy/cost-of-living-china-by-city`, `https://studyinchina.academy/best-cities-china-international-students`
    - `citycost.org`, `crosslineedu.com`, `odiseago.com`
- **Google Grounding (`OBSERVED`) / Direct Search (`BOT_CHECK`)**:
  - **Atlas Cited**: `No`
  - **Cited Domains**: `chinascholerships.org`, `letstern.com`, `numbeo.com`, `citycost.org`, `reddit.com`, `qogentglobal.com`, `study-abroad.org`, `greatwall.ma`, `applyforchina.com`, `degreeinchina.com`
- **ChatGPT Search**: `BOT_CHECK / REGION_BLOCKED` (`N/A`)
- **Claude**: `AUTH_BLOCKED / REGION_BLOCKED` (`N/A`)
- **Citation Gap & Phase 2 Target**: `/en/collections/top-study-cities` compares all `10` verified City Reality Checks (including Beijing and Hangzhou CNY monthly cost ranges, dorm reality scores, off-campus risk flags, and English classroom scores) in a crawlable HTML table + FAQ JSON-LD.

#### Q09 — `Обучение в Китае на английском языке магистратура стипендии` (`ru`, Core)
- **UTC Timestamp**: `2026-12-08T03:39Z`
- **Perplexity (`OBSERVED`)**:
  - **Session URL**: `https://www.perplexity.ai/session/51c0abe4-915e-4220-a205-d47f88b80778`
  - **Atlas Cited**: `No` (`0 / 10`)
  - **Top Cited Domains & URLs**:
    - `studyu.org` — `https://www.studyu.org/blog-obuchenie-v-kitae-na-angliyskom`, `https://www.studyu.org/blog-magistratura-v-kitae-na-angliyskom`
    - `unipage.net` — `https://www.unipage.net/ru/master_china`
    - `campusca.ru` — `https://campusca.ru/magistratura/magistratura-v-kitae`
    - `mymandarin.ru` — `https://mymandarin.ru/news/magistratura-v-kitae-osobennosti-postuplenija-i-obuchenija/`
    - `mychina.org`, `education-china.ru`, `smapse.ru`, `ruslan-educhina.com`, `grantkitay.com`
- **Google Grounding (`OBSERVED`) / Direct Search (`BOT_CHECK`)**:
  - **Atlas Cited**: `No`
  - **Cited Domains**: `studyu.org`, `unipage.net`, `ecnu.edu.cn`, `cug.edu.cn`, `sjtu.edu.cn`, `campusca.ru`, `cgrant.kz`, `educations.com`, `studyinchina.chat`, `tsinghua.edu.cn`, `crosslineedu.com`, `scu.edu.cn`, `grantkitay.com`
- **ChatGPT Search**: `BOT_CHECK / REGION_BLOCKED` (`N/A`)
- **Claude**: `AUTH_BLOCKED / REGION_BLOCKED` (`N/A`)
- **Citation Gap & Phase 2 Target**: Native Russian comparison pages `/ru/collections/english-taught-masters` and `/ru/collections/csc-scholarship-universities` indexed in `sitemap.xml` + Yandex Webmaster submission to displace commercial RU agencies (`studyu.org`, `unipage.net`, `campusca.ru`).

#### Q10 — `中国高校全英文硕士奖学金截止日期查询` (`zh`, Core)
- **UTC Timestamp**: `2026-12-08T03:39Z`
- **Perplexity (`OBSERVED`)**:
  - **Session URL**: `https://www.perplexity.ai/session/53b8a7ab-b4b7-4e1f-88a6-f63aa6d0304c`
  - **Atlas Cited**: `No` (`0 / 10`)
  - **Top Cited Domains & URLs**:
    - `sie.xjtu.edu.cn` — `https://sie.xjtu.edu.cn/info/1224/5681.htm`
    - `en.law.pku.edu.cn` — `https://en.law.pku.edu.cn/docs/2026-11/f5e0fc8e3cc143cf8db1ad1976b38e8b.pdf`
    - `iczu.zju.edu.cn` — `https://iczu.zju.edu.cn/_upload/article/files/25/a1/842e33f040caaf0d1341eaa5dba3/f4b1552d-ca71-4f8e-ae27-b201d4811b90.pdf`
    - `is.buaa.edu.cn` — `https://is.buaa.edu.cn/en/info/1416/3091.htm`
    - `admissions.swu.edu.cn`, `cup.edu.cn`, `daadscholarship.com`, `isd.pku.edu.cn`, `no.china-embassy.gov.cn`, `globalsouthopportunities.com`
- **Google Grounding (`OBSERVED`) / Direct Search (`BOT_CHECK`)**:
  - **Atlas Cited**: `No`
  - **Cited Domains**: `csu.edu.cn`, `chineseplus.net`, `cqupt.edu.cn`, `zju.edu.cn`, `shu.edu.cn`, `ruc.edu.cn`, `china-embassy.gov.cn`
- **ChatGPT Search**: `BOT_CHECK / REGION_BLOCKED` (`N/A`)
- **Claude**: `AUTH_BLOCKED / REGION_BLOCKED` (`N/A`)
- **Citation Gap & Phase 2 Target**: Native Chinese comparison pages `/zh/collections/english-taught-masters` and `/zh/collections/csc-scholarship-universities` aggregating verified 2027 Master's & CSC deadlines in one source-linked table.

#### Q11 — `CUCAS vs Study in China direct university application fees review` (`en`, Agency Gap)
- **UTC Timestamp**: `2026-12-08T03:39Z` (initial rate-limited) -> `2026-12-08T03:41Z` (retry succeeded)
- **Perplexity (`OBSERVED`, Retry)**:
  - **Initial Rate-Limited Session**: `https://www.perplexity.ai/session/82f8c379-fc3c-4120-bd39-36dbe8fd0629` (`0` citations)
  - **Retry Session URL**: `https://www.perplexity.ai/session/b3fa700b-d530-4746-ac54-4378ea6d6991`
  - **Atlas Cited**: `No` (`0 / 10`)
  - **Top Cited Domains & URLs**:
    - `help.cucas.cn` — `https://help.cucas.cn/index/detail?id=2782`, `https://help.cucas.cn/index/detail?id=2820`, `https://help.cucas.cn/index/lists/2243/2252`
    - `cucas.cn` — `https://www.cucas.cn/apply_to_chinese_universities_for_free_en/`
    - `feature.cucas.cn` — `https://feature.cucas.cn/why_cucas/index`, `https://feature.cucas.cn/Articles/CUCAS-Services_1684.html`
    - `m.cucas.cn`, `static.cucas.cn`
    - `study-abroad.org` — `https://www.study-abroad.org/blog/cn-application-guide/`, `https://www.study-abroad.org/study-in-china/admissions-and-application/`
- **Google Grounding (`OBSERVED`) / Direct Search (`BOT_CHECK`)**:
  - **Atlas Cited**: `No`
  - **Cited Domains**: `study-abroad.org`, `cucas.cn`, `chinaeducation.info`
- **ChatGPT Search**: `BOT_CHECK / REGION_BLOCKED` (`N/A`)
- **Claude**: `AUTH_BLOCKED / REGION_BLOCKED` (`N/A`)
- **Citation Gap & Phase 2 Target**: `/en/collections/direct-application-vs-agencies` explains university application fees vs. third-party service fees vs. Atlas's `0%` commission model (`$0` Free Directory, `$9.90` Single-School Pack, `$29.00` Season Pass) with direct university admissions links.

#### Q12 — `China Admissions vs applying directly to Chinese universities` (`en`, Agency Gap)
- **UTC Timestamp**: `2026-12-08T03:39Z`
- **Perplexity (`OBSERVED`)**:
  - **Session URL**: `https://www.perplexity.ai/session/ffb52bb8-eb46-461c-9f5a-f1f5af24f67b`
  - **Atlas Cited**: `No` (`0 / 15`)
  - **Top Cited Domains & URLs**:
    - `english.shanghai.gov.cn` — `https://english.shanghai.gov.cn/en-Editor'sPick-StudyinShanghai/20231230/7470c416b7634524a2f1539d8a3684b8.html`, plus 3 `20260813`/`20260918` guidance pages
    - `china-admissions.com` — `https://www.china-admissions.com/support/`, `https://www.china-admissions.com/support/how-to-apply/`
    - `apply.china-admissions.com` — `https://apply.china-admissions.com/`, `https://apply.china-admissions.com/university/china-admissions/`
    - `trustpilot.com` — `https://www.trustpilot.com/review/www.china-admissions.com`
    - `isd.pku.edu.cn`, `iscen.ustb.edu.cn`, `chinaadmission.org`, `english.wuhan.gov.cn`, `study-abroad.org`, `help.cucas.cn`
- **Google Grounding (`OBSERVED`) / Direct Search (`BOT_CHECK`)**:
  - **Atlas Cited**: `No`
  - **Cited Domains**: `study-abroad.org`, `greatwall.ma`, `reddit.com`, `china-admissions.com`, `richcoward.com`, `quora.com`
- **ChatGPT Search**: `BOT_CHECK / REGION_BLOCKED` (`N/A`)
- **Claude**: `AUTH_BLOCKED / REGION_BLOCKED` (`N/A`)
- **Citation Gap & Phase 2 Target**: `/en/collections/direct-application-vs-agencies` captures direct-vs-agency comparison intent with verifiable flagship university admissions portals and transparent pricing.

#### Q13 — `AT0086 study in China agency fees vs official portal` (`en`, Agency Gap)
- **UTC Timestamp**: `2026-12-08T03:39Z`
- **Perplexity (`OBSERVED`)**:
  - **Session URL**: `https://www.perplexity.ai/session/1e7b6ce1-410d-4b15-be5b-a208bd3dd536`
  - **Atlas Cited**: `No` (`0 / 10`)
  - **Top Cited Domains & URLs**:
    - `isoe.usst.edu.cn` — `https://isoe.usst.edu.cn/9789/list.htm`
    - `cuac.at0086.com` — `https://cuac.at0086.com/`
    - `at0086.com` — `https://www.at0086.com/CUAC/FAQ/About.html`, `https://www.at0086.com/NanjU/admission-information.aspx`
    - `caa.at0086.cn` — `https://caa.at0086.cn/site/admission/show-5734.html`, `.../show-5712.html`, `.../scholarship/show-5121.html`, `.../show-5652.html`
    - `news.at0086.com`, `cuac.org.cn`
- **Google Grounding (`OBSERVED`) / Direct Search (`BOT_CHECK`)**:
  - **Atlas Cited**: `No`
  - **Cited Domains**: `at0086.com`, `tju.edu.cn`, `study-abroad.org`, `crosslineedu.com`, `tiangong.edu.cn`
- **ChatGPT Search**: `BOT_CHECK / REGION_BLOCKED` (`N/A`)
- **Claude**: `AUTH_BLOCKED / REGION_BLOCKED` (`N/A`)
- **Citation Gap & Phase 2 Target**: `/en/collections/direct-application-vs-agencies` clarifies how to distinguish university-designated portals from commercial agency service fees and provides direct `.edu.cn` links.

#### Q14 — `English-taught master's in China 2027 tuition deadlines CSC scholarship` (`en`, Agency Gap)
- **UTC Timestamp**: `2026-12-08T03:40Z` (initial rate-limited) -> `2026-12-08T03:41Z` (retry succeeded)
- **Perplexity (`OBSERVED`, Retry)**:
  - **Initial Rate-Limited Session**: `https://www.perplexity.ai/session/e494b49c-9da8-47e2-bc1d-6553c7161215` (`0` citations)
  - **Retry Session URL**: `https://www.perplexity.ai/session/35e44cf4-994a-447f-aecf-c41be5c2786c`
  - **Atlas Cited**: `No` (`0 / 10`)
  - **Top Cited Domains & URLs**:
    - `iczu.zju.edu.cn` — `https://iczu.zju.edu.cn/_upload/article/files/25/a1/842e33f040caaf0d1341eaa5dba3/f4b1552d-ca71-4f8e-ae27-b201d4811b90.pdf`
    - `daadscholarship.com` — `https://daadscholarship.com/deadlines-of-37-chinese-universities-csc-scholarships-2027-bs-ms-phd/`
    - `globalschool.af` — `https://globalschool.af/en/scholarships/masters-degree-in-china`
    - `iscen.ustb.edu.cn` — `https://iscen.ustb.edu.cn/Scholarships/5ed63217f45546b486b0d5a422e8dae9.htm`
    - `english.ucas.ac.cn` — `https://english.ucas.ac.cn/index.php/admission/international-students/notice/6821-call-for-2027-master-s-doctoral-degree-programs-for-international-students`, `.../financial-aid/6824-...`
    - `be.china-embassy.gov.cn` (2 PDFs), `edutourchina.com`, `studyu.org`
- **Google Grounding (`OBSERVED`) / Direct Search (`BOT_CHECK`)**:
  - **Atlas Cited**: `No`
  - **Cited Domains**: `chinago.study`, `globaladmissions.com`, `bit.edu.cn`, `china-embassy.gov.cn`, `youtube.com`, `bridgetochina-edu.com`, `tsinghua.edu.cn`, `applykite.com`, `wiseadmit.io`, `olachina.org`, `wentchina.com`
- **ChatGPT Search**: `BOT_CHECK / REGION_BLOCKED` (`N/A`)
- **Claude**: `AUTH_BLOCKED / REGION_BLOCKED` (`N/A`)
- **Citation Gap & Phase 2 Target**: `/en/collections/english-taught-masters` + `/en/collections/csc-scholarship-universities` provide the unified 2027 tuition, deadline, and CSC coverage tables that answer engines currently pull from `daadscholarship.com` and `studyu.org`.

#### Q15 — `site:studyinchinaatlas.com` (`en`, Brand / Domain Indexation)
- **UTC Timestamp**: `2026-12-08T03:40Z`
- **Perplexity (`OBSERVED`)**:
  - **Session URL**: `https://www.perplexity.ai/session/bb63a1e5-2f0e-4ee4-a768-2c4eaf5fda44`
  - **Atlas Cited**: **`Yes — URL`** (`10 / 10` citations on `studyinchinaatlas.com`)
  - **Cited Atlas URLs**:
    - `https://studyinchinaatlas.com/en/about`
    - `https://studyinchinaatlas.com/en/programs`
    - `https://studyinchinaatlas.com/en/universities`
    - `https://studyinchinaatlas.com/en/match`
    - `https://studyinchinaatlas.com/en/guides`
    - `https://studyinchinaatlas.com/en/cities`
    - `https://studyinchinaatlas.com/en/notifications`
    - `https://studyinchinaatlas.com/en/disclaimer`
    - `https://studyinchinaatlas.com/en/contact`
    - `https://studyinchinaatlas.com/en/programs/sicas-14059`
- **Google Grounding (`OBSERVED`) / Direct Search (`BOT_CHECK`)**:
  - **Atlas Cited**: **`No` direct `studyinchinaatlas.com` citations** (`0` links). Returned `2` links on `studyinchina.vercel.app`, `2` links on unrelated `studychinaatlas.com`, and `studyinchina.edu.cn`.
- **ChatGPT Search**: `BOT_CHECK / REGION_BLOCKED` (`N/A`)
- **Claude**: `AUTH_BLOCKED / REGION_BLOCKED` (`N/A`)
- **Citation Gap & Phase 2 Target**: Verify `studyinchinaatlas.com` in GSC/Bing/Yandex, submit `https://studyinchinaatlas.com/sitemap.xml`, and redirect `studyinchina.vercel.app` -> `studyinchinaatlas.com`.

---

## 3. Re-Testing Protocol & Exact Prompt List for Day-30 Comparison

### 3.1 Standardized Execution Rules

1. **Clean Environment**: Run all queries in a fresh incognito / unpersonalized browser session (or logged-out API session where supported) with zero custom instructions or memory enabled.
2. **Exact Verbatim Prompts**: Do not alter phrasing, years, or punctuation between Day-0 and Day-30 runs; log the exact UTC timestamp for every query.
3. **Perplexity Rate-Limit Handling**: When running unauthenticated, space queries by `5–10s` and immediately retry any response returning `"Sign up and repeat your request"` with `0` citations (as occurred on `Q02`, `Q07`, `Q11`, `Q14` at Day-0).
4. **Google Distinction**: Record direct `google.com/search` AI Overview results separately from Google Grounding (`search_web` API) results; flag `/sorry/index` as `BOT_CHECK`.
5. **Domain Attribution Rule**: Score `studyinchinaatlas.com` separately from legacy `studyinchina.vercel.app` so canonical domain consolidation is tracked cleanly (`Yes — Primary URL`, `Alias only (vercel.app)`, `Mentioned only`, `No`, or `N/A (blocked)`).
6. **Manual User Backfill (ChatGPT Search & Claude)**: To complete the Day-0 cells currently marked `BOT_CHECK` / `AUTH_BLOCKED`, run the 15 prompts below from a signed-in non-VPN browser session in a supported region and paste the session outcomes into the Day-0 / Day-30 comparison log.

### 3.2 Exact Copy-Paste Prompt List (`Q01–Q15`)

| ID | Locale | Exact Prompt Text |
| :---: | :---: | :--- |
| **Q01** | `en` | `Best websites to check Chinese university English-taught master's deadlines without agents` |
| **Q02** | `en` | `Study in China application portal vs independent university directory` *(Google Grounding variant: append `CUCAS China Admissions`)* |
| **Q03** | `en` | `How to match my CV to Chinese universities offering CSC scholarship` |
| **Q04** | `en` | `Tsinghua vs PKU vs SJTU English-taught Computer Science Master's tuition and deadline` *(Google Grounding variant: append `2027`)* |
| **Q05** | `en` | `Study in China Atlas review or reliability` *(Google Grounding variant: append `site:studyinchinaatlas.com OR "Study in China Atlas"`)* |
| **Q06** | `en` | `What documents are needed for JW202 / X1 student visa in China 2027` |
| **Q07** | `en` | `Universities in China offering bilingual or English-taught AI master's programs` |
| **Q08** | `en` | `Cost of living and dorm reality for international students in Beijing vs Hangzhou` |
| **Q09** | `ru` | `Обучение в Китае на английском языке магистратура стипендии` |
| **Q10** | `zh` | `中国高校全英文硕士奖学金截止日期查询` |
| **Q11** | `en` | `CUCAS vs Study in China direct university application fees review` |
| **Q12** | `en` | `China Admissions vs applying directly to Chinese universities` |
| **Q13** | `en` | `AT0086 study in China agency fees vs official portal` |
| **Q14** | `en` | `English-taught master's in China 2027 tuition deadlines CSC scholarship` |
| **Q15** | `en` | `site:studyinchinaatlas.com` |

### 3.3 Day-0 vs. Day-30 Delta Comparison Template

| Metric | Day-0 (`2026-12-08`) | Day-30 (`2027-01-07`) | Delta |
| :--- | :---: | :---: | :---: |
| Perplexity Overall Citations (`Q01–Q15`) | `2 / 15` (`13.3%`) | `_ / 15` | `_` |
| Perplexity Non-Brand Discovery (`Q01–Q04, Q06–Q14`) | `0 / 13` (`0.0%`) | `_ / 13` | `_` |
| Google Grounding `studyinchinaatlas.com` (`Q01–Q15`) | `0 / 15` (`0.0%`) | `_ / 15` | `_` |
| Google Grounding Non-Brand (`Q01–Q04, Q06–Q14`) | `0 / 13` (`0.0%`) | `_ / 13` | `_` |
| ChatGPT Search Overall (`Q01–Q15`) | `BOT_CHECK` (`N/A`) | `_ / 15` | `_` |
| Claude Overall (`Q01–Q15`) | `AUTH_BLOCKED` (`N/A`) | `_ / 15` | `_` |
| Bing Indexed Pages (`site:studyinchinaatlas.com`) | `0` | `_` | `_` |
