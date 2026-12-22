# Wave L Verified B2B Expansion Summary (2026-12-22)

Source CSV: [`wave-l-verified-b2b-expansion-20261222.csv`](./wave-l-verified-b2b-expansion-20261222.csv)  
Baseline CSV: [`wave-h-verified-b2b-directory-20261222.csv`](./wave-h-verified-b2b-directory-20261222.csv)

All **50 new rows** (30 overseas Study-in-China education agencies + 20 Chinese university International Education Colleges on `.edu.cn`) were verified via live `search_web` checks on `2026-12-22`. Schema matches Wave H exactly (`category,country,org_name,website,public_contact_email_or_page,focus_tracks,source_url,checked_at`), with **0 duplicate domains, organization names, or emails** against Wave H's 70 rows. Only publicly listed websites and plain-text contact emails are recorded; form-only agencies are explicitly marked `N/A` (zero invented or guessed addresses).

## Wave L Region & Country Breakdown (+50 Leads)

| Region / Category | Country / Scope | Count | Direct Public Email | Form / Channel Only (`N/A`) | Primary Focus Tracks |
| :--- | :--- | :---: | :---: | :---: | :--- |
| **LATAM** (`agency`) | Brazil (2), Colombia (3), Peru (1), Latin America (1) | 7 | 6 | 1 | Mandarin immersion, UG/PG, CSC/partial scholarships, X1/X2 visas |
| **MENA** (`agency`) | Egypt (1), Morocco (2), Turkey (2), UAE (1), Algeria (1) | 7 | 7 | 0 | University admissions, scholarships, CSCA prep, X1/X2 visas |
| **Europe** (`agency`) | United Kingdom (2), Spain (1), France (1), Italy (1), Netherlands (1), Russia (2) | 8 | 8 | 0 | UG/PG/PhD/MBBS/language, consortium grants, visa/relocation |
| **East & South Asia** (`agency`) | Malaysia (2), Philippines (1), South Korea (1), Japan (1), Nepal (1), Sri Lanka (1), Mongolia (1) | 8 | 7 | 1 | Pre-uni, UG/PG, MBBS, Mandarin, provincial/university scholarships |
| **Subtotal** | **Wave L Overseas Agencies** | **30** | **28 (93.3%)** | **2 (6.7%)** | |
| **China IEC** (`university_iec`) | China (`.edu.cn`) | 20 | 20 (100%) | 0 | Official `.edu.cn` portals & `@...edu.cn` admissions desks |
| **Wave L Total** | **All New Leads** | **50** | **48 (96.0%)** | **2 (4.0%)** | |

## Combined Directory Totals (Wave H + Wave L = 120)

| Cohort | Overseas Agencies | Chinese University IECs | Total Leads | Direct Public Email | Form / Channel Only (`N/A`) |
| :--- | :---: | :---: | :---: | :---: | :---: |
| Wave H (`wave-h-verified-b2b-directory-20261222.csv`) | 50 | 20 | 70 | 67 (95.7%) | 3 (4.3%) |
| Wave L (`wave-l-verified-b2b-expansion-20261222.csv`) | 30 | 20 | 50 | 48 (96.0%) | 2 (4.0%) |
| **Combined H + L** | **80** | **40** | **120** | **115 (95.8%)** | **5 (4.2%)** |

## Data Hygiene & Reserve Notes

- **Form-only (`N/A`) rows in Wave L (2)**: `Ruslan Edu (Estudiar en China)` (online advisory form) and `JACC (Japan Asia Cultural Center)` (official inquiry/brochure request form).
- **Platform / consortium distinction**: `China Admissions` (`china-admissions.com`), `China Campus Network` (`chinacampus.ru`), and `Portal China` (`portalchina.ru`) operate as multi-university platforms/consortia — prioritize partnership-tier outreach over single-counselor agency templates.
- **Public Gmail/Yahoo desks (2)**: `Focus Education` (`focus.education12@gmail.com`) and `Study In China Sri Lanka` (`studyinchinalink@yahoo.com`) — verify deliverability with a lightweight pilot note before bulk sequences.
- **Excluded duplicates / reserves**: Branch domains already represented in Wave H (`gostudyin.com`, `admissions.cn`, `futureconsultingedu.com`, `studyinchinas.com`) were intentionally excluded to guarantee 0 overlap. Additional verified reserves ready for Wave M include `Academix` (Turkey, `info@academix.com.tr`), `Al-Hamdani Company` (MENA, `info@alhamdaniglobal.com`), `Shiksha Sewa` (Nepal, `shikshasewa149@gmail.com`), `NIEC` (Nepal, `info@niec.edu.np`), `Ceylon Open Campus` (Sri Lanka, `coc.ceylon@gmail.com`), `HSK Mongolia` (`info@hsk-center.mn`), and `Nanyang Education Management` (Malaysia, `info@nanyangedumy.com`).
