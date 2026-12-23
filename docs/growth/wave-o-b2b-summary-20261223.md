# Wave O Verified B2B Expansion Summary (2026-12-23)

Source CSV: [`wave-o-verified-b2b-expansion-20261223.csv`](./wave-o-verified-b2b-expansion-20261223.csv)  
Prior CSVs: [`wave-h-verified-b2b-directory-20261222.csv`](./wave-h-verified-b2b-directory-20261222.csv) · [`wave-l-verified-b2b-expansion-20261222.csv`](./wave-l-verified-b2b-expansion-20261222.csv) · [`wave-m-verified-b2b-expansion-20261222.csv`](./wave-m-verified-b2b-expansion-20261222.csv) · [`wave-n-verified-b2b-expansion-20261222.csv`](./wave-n-verified-b2b-expansion-20261222.csv)

All **40 new rows** (25 overseas Study-in-China agencies + 15 Chinese university International Education Colleges strictly on `.edu.cn`) were verified via live `search_web` checks on `2026-12-23`. Schema matches Waves H, L, M, and N (`category,country,org_name,website,public_contact_email_or_page,focus_tracks,source_url,checked_at`). Automated Python verification confirmed **0 duplicate hostnames, root domains, normalized organization names, or primary/secondary emails** across all **240** combined rows (**0 schema/URL issues in Wave O**; **0 placeholder/fabricated emails**). **38/40 (95.0%)** Wave O rows carry direct publicly listed emails (**23/25** agencies, **15/15** IECs on `@...edu.cn`); **2/40 (5.0%)** are form/WhatsApp-only and explicitly marked `N/A`.

## Wave O Region & Country Breakdown (+40 Leads)

| Region / Category | Country / Scope | Count | Direct Public Email | Form / Channel Only (`N/A`) | Primary Focus Tracks |
| :--- | :--- | :---: | :---: | :---: | :--- |
| **Nordic** (`agency`) | Finland (1), Denmark (1), Sweden (2) | 4 | 4 | 0 | Study abroad semesters (Shanghai Univ., UNNC), Mandarin language travel in Beijing/Shanghai |
| **LATAM** (`agency`) | Ecuador (1), Brazil (2), Mexico (1) | 4 | 4 | 0 | Admissions, Mandarin courses, high school & educator exchanges incl. China |
| **Central Asia** (`agency`) | Kyrgyzstan (1), Kazakhstan (1), Uzbekistan (1) | 3 | 2 | 1 | UG/PG, language courses, China university grant advising (Bishkek/Almaty/Astana/Tashkent) |
| **Sub-Saharan Africa** (`agency`) | Rwanda (1), Ethiopia (1), Republic of the Congo (1), Nigeria (1), Ghana (1), Africa / Global (1) | 6 | 6 | 0 | CSC/Belt & Road/CAFP scholarships, X1 visas, Francophone & Anglophone China admissions |
| **Southeast Asia** (`agency`) | Indonesia (2), Malaysia (1), Vietnam (1) | 4 | 3 | 1 | ICEF-accredited advising, HSK/UG/PG/PhD, school matching, scholarships, housing/visas |
| **MENA** (`agency`) | Qatar (1), UAE (1), Algeria (1), Morocco (1) | 4 | 4 | 0 | MBBS/BDS & degree admissions, GCC/Maghreb student placement, visas & scholarships |
| **Subtotal** | **Wave O Overseas Agencies** | **25** | **23 (92.0%)** | **2 (8.0%)** | |
| **China IEC** (`university_iec`) | China (`.edu.cn`) | 15 | 15 (100.0%) | 0 | Official `.edu.cn` portals & `@...edu.cn` admissions desks |
| **Wave O Total** | **All New Leads** | **40** | **38 (95.0%)** | **2 (5.0%)** | |

## Combined Directory Totals (Wave H + L + M + N + O = 240)

| Cohort | Overseas Agencies | Chinese University IECs | Total Leads | Direct Public Email | Form / Channel Only (`N/A`) |
| :--- | :---: | :---: | :---: | :---: | :---: |
| Wave H (`wave-h-verified-b2b-directory-20261222.csv`) | 50 | 20 | 70 | 67 (95.7%) | 3 (4.3%) |
| Wave L (`wave-l-verified-b2b-expansion-20261222.csv`) | 30 | 20 | 50 | 48 (96.0%) | 2 (4.0%) |
| Wave M (`wave-m-verified-b2b-expansion-20261222.csv`) | 25 | 15 | 40 | 39 (97.5%) | 1 (2.5%) |
| Wave N (`wave-n-verified-b2b-expansion-20261222.csv`) | 25 | 15 | 40 | 40 (100.0%) | 0 (0.0%) |
| Wave O (`wave-o-verified-b2b-expansion-20261223.csv`) | 25 | 15 | 40 | 38 (95.0%) | 2 (5.0%) |
| **Combined H + L + M + N + O** | **155** | **85** | **240** | **232 (96.7%)** | **8 (3.3%)** |

Across all 5 waves, the directory spans **74 unique country/region labels** (up from 65 after Wave N; **9 net-new labels** in Wave O: `Africa / Global`, `Denmark`, `Ecuador`, `Ethiopia`, `Finland`, `Kyrgyzstan`, `Qatar`, `Republic of the Congo`, and `Rwanda`) with **85** verified Chinese university IEC portals strictly on `.edu.cn` and `@...edu.cn` domains.

## Data Hygiene & Outreach Notes

- **Form / WhatsApp-only rows (`N/A`, 2)**:
  - `China Campus Network Uzbekistan` (`ccn.uz`, Uzbekistan) — Tashkent branch of the China Campus Network consortium (distinct domain, host, country, and entity from Wave H's Russia entry `chinacampus.ru`); application/contact forms only.
  - `ChinaUniMatch` (`chinaunimatch.com`, Malaysia) — KL/Hainan matching agency; consultation booking form and WhatsApp only (no public email).
- **Webmail / personal-provider public desks (3)**:
  - `YourChina` (`yourchina.kz`, Kazakhstan) — publishes `bestworldeducation@gmail.com` for partnerships.
  - `Bridge to China` (`bridgetochina-edu.com`, Republic of the Congo / Beijing) — publishes `bridgetochina-edu@outlook.com`.
  - `Jembatan Studi China` (`jembatanstudichina.com`, Indonesia) — publishes `fianna1022@126.com`.
  - Pilot-test deliverability before scaling sequences to these three webmail addresses.
- **Cross-domain / organizational segmentation**:
  - `AFS Intercultura Brasil` (`afs.org.br`, promoted from Wave N reserves) publishes `intercambio.afs@afs.org` (and partnerships `bra.aliancas@afs.org`).
  - `VNIS Education` (`vnis.education`, Vietnam) publishes `partners@vnis.edu.vn` and is ICEF-accredited across multi-destination advising incl. China.
  - `ASSE México` (`assemexico.com`, Mexico) publishes `assemexico@asse.com` (high-school exchange focus, distinct from degree agencies).
  - `Study in China Academy (SICA)` (`studyinchina.academy`, Africa / Global) is HQ'd in Guangzhou with dedicated African scholarship tracks (CSC / Belt & Road / CAFP).
- **Chinese university IEC quality bar**: All 15 Wave O IECs use official `.edu.cn` portals and `@...edu.cn` admissions emails; `Hunan University` was intentionally held back because its primary public scholarship addresses are QQ/126 rather than `@hnu.edu.cn`.
- **Verified reserves for future waves**: `Study Gate` (`studygate.online`, `contact@studygate.online`, Morocco), `UniHawk` (`unihawk.com`, `hello@unihawk.com`, UAE/Saudi/Qatar), `Universal SUP` (`universalsup.org`, `contact@universalsup.ma`, Morocco), `YFU Brasil` (`yfubrasil.org.br`, `yfu@yfubrasil.org.br`, Brazil), `EduTourChina` (`edutourchina.com`, `info@edutourchina.com`), `Study At China` (`studyatchina.com`, `info@studyatchina.com`), `EDU-Admission` (`edu-admission.com`, `application@edu-admission.com`), `GoEduChina` (`goeduchina.com`, `support@mail.goeduchina.com`), `Northeast Forestry University` (`siee.nefu.edu.cn`, `SIEE@nefu.edu.cn`), and `Hunan University` (`wsc.hnu.edu.cn`, `303183478@qq.com`).
