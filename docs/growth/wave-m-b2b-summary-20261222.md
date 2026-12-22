# Wave M Verified B2B Expansion Summary (2026-12-22)

Source CSV: [`wave-m-verified-b2b-expansion-20261222.csv`](./wave-m-verified-b2b-expansion-20261222.csv)  
Prior CSVs: [`wave-h-verified-b2b-directory-20261222.csv`](./wave-h-verified-b2b-directory-20261222.csv) · [`wave-l-verified-b2b-expansion-20261222.csv`](./wave-l-verified-b2b-expansion-20261222.csv)

All **40 new rows** (25 overseas Study-in-China agencies/networks + 15 Chinese university International Education Colleges on `.edu.cn`) were verified via live `search_web` checks on `2026-12-22`. Schema matches Wave H and Wave L exactly (`category,country,org_name,website,public_contact_email_or_page,focus_tracks,source_url,checked_at`). Automated verification confirmed **0 duplicate hostnames, root domains, normalized organization names, or primary/secondary emails** across all **160** combined rows. Only publicly listed websites and plain-text contact emails are recorded; form/social-only agencies are explicitly marked `N/A`.

## Wave M Region & Country Breakdown (+40 Leads)

| Region / Category | Country / Scope | Count | Direct Public Email | Form / Channel Only (`N/A`) | Primary Focus Tracks |
| :--- | :--- | :---: | :---: | :---: | :--- |
| **Commonwealth** (`agency`) | Australia (1), Canada (1), New Zealand (1), South Africa (1) | 4 | 4 | 0 | Bilateral exchanges, study tours, internships, scholarships, vocational tracks |
| **EU** (`agency`) | Poland (1), Sweden (1), Germany (1), Austria (1) | 4 | 4 | 0 | UG/PG/PhD/MBBS, high school exchange, CSC scholarships, academic networks |
| **CIS** (`agency`) | Uzbekistan (2), Azerbaijan (1), Belarus (1) | 4 | 4 | 0 | 985/211 placements, CSC/institutional grants, X1 student visas |
| **Africa** (`agency`) | Kenya (1), Ghana (1), Tanzania (1), Uganda (1) | 4 | 4 | 0 | English-taught MBBS/STEM/business, scholarships, visa guidance |
| **MENA** (`agency`) | Turkey (1), Jordan (1), MENA (1) | 3 | 3 | 0 | Language/HSK prep, UG/PG China programs, Arabic/MENA admissions platforms |
| **SEA** (`agency`) | Singapore (1), Cambodia (1), Myanmar (1) | 3 | 2 | 1 | UG/PG admissions, CSCA test prep, CSC/university scholarships |
| **LATAM** (`agency`) | Mexico (1), Argentina (1), Chile (1) | 3 | 3 | 0 | Mandarin immersion, HSK exams, cultural/study trips, academic bridges |
| **Subtotal** | **Wave M Overseas Agencies** | **25** | **24 (96.0%)** | **1 (4.0%)** | |
| **China IEC** (`university_iec`) | China (`.edu.cn`) | 15 | 15 (100.0%) | 0 | Official `.edu.cn` portals & `@...edu.cn` admissions desks |
| **Wave M Total** | **All New Leads** | **40** | **39 (97.5%)** | **1 (2.5%)** | |

## Combined Directory Totals (Wave H + Wave L + Wave M = 160)

| Cohort | Overseas Agencies | Chinese University IECs | Total Leads | Direct Public Email | Form / Channel Only (`N/A`) |
| :--- | :---: | :---: | :---: | :---: | :---: |
| Wave H (`wave-h-verified-b2b-directory-20261222.csv`) | 50 | 20 | 70 | 67 (95.7%) | 3 (4.3%) |
| Wave L (`wave-l-verified-b2b-expansion-20261222.csv`) | 30 | 20 | 50 | 48 (96.0%) | 2 (4.0%) |
| Wave M (`wave-m-verified-b2b-expansion-20261222.csv`) | 25 | 15 | 40 | 39 (97.5%) | 1 (2.5%) |
| **Combined H + L + M** | **105** | **55** | **160** | **154 (96.25%)** | **6 (3.75%)** |

## Data Hygiene & Outreach Notes

- **Form/channel-only (`N/A`) row in Wave M (1)**: `CSCA Myanmar` (`cscamyanmar.com`) — web consultation and social channels only (no public email).
- **Public Gmail desks (2)**: `Asia Consult` (`asiaconsult.corp@gmail.com`, Uzbekistan) and `HansEDU` (`hansedu.consultancy@gmail.com`, Cambodia) — run a lightweight pilot send before bulk sequences.
- **Institutional / cultural bridge distinction**: `SACEEA` (Australia), `NZCEDA` (New Zealand), `CCIEEC` (South Africa), `Eurasia-Pacific Uninet` (Austria), `ACCA` (Argentina), and `Centro Cultural Chino` (Chile) operate as bilateral associations, academic networks, or cultural centers rather than pure commission-based agencies — tailor outreach toward institutional/partner referrals.
- **Excluded duplicates & dropped unverified candidates**:
  - Excluded overlapping branch domains already in Wave H/L (`gostudyin.com`, `admissions.cn`, `studyinchinas.com`, `cgrant.kz`, `chinacampus.ru`, `chinaeduguide.com`/`studyinchina.com.de`).
  - Dropped `nanyangedumy.com` (did not resolve in live `site:` verification) and `hnu.edu.cn` (listed only `qq.com`/`126.com` admissions emails instead of `@...edu.cn`).
- **Additional live-verified reserves for future waves**: `Go Study in China` (B2B white-label partner, `Service@gostudyinchina.com`), `DS Education` (Singapore/Cambodia, `support@dseducation.sg`), `SagePaths Global Education` (Singapore, `hello@sagepaths.sg`), `Creaticks` (Saudi Arabia, `study@creaticks.com`), `Africa-China Centre for Policy and Advisory` (Ghana, `studyinchina@thechinacentre.org`), `CSCA Azerbaijan Center` (`studyatchina.org`, `info@cscacenter.org`), and `SICAS` (`sicas.cn`, `service@sicas.cn`).
