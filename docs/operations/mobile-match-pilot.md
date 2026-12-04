# Mobile matching pilot

The English pilot starts at [Find a program](https://studyinchina.vercel.app/en/match). The same mobile flow covers undergraduate, graduate and non-degree applicants.

## Production checks

- Open the link in Safari, Chrome and the WhatsApp in-app browser on real iOS and Android devices. Try a Word file, a PDF, a failed upload, slow network, returning from an official link and opening a saved program on a second device.
- With a synthetic CV containing a unique marker, check the browser network, provider request and server logs. Matching sends only the selected fields. M4 receives the reviewed academic excerpt after consent. Keep filenames, excerpts, education and email out of telemetry.
- For account sync, configure the student workspace secret and enable the flag after the existing Redis, Turnstile and email service are ready. Test a one-time code with an authorized test mailbox, verify data isolation between two accounts, and verify deletion on a second device. The synced workspace uses a one-year inactivity expiry. Check provider backup and email retention before publishing retention claims about those providers.
- The optional CV API has its own key and current cap of 30 requests per hour. Match cards and evidence answers work at that cap. Use an authorized student-serving MiniMax key and its appropriate region. A brief 100-user replay against a non-production deployment should report base-result p95, failure rate and throughput separately from AI. Approve measured AI capacity and a cost budget before expanding it.
- The mobile install prompt works where the browser supports installing. The offline page shows only explicitly saved public facts with their evidence date. Calendar files use the stated admissions day and let the student add a local reminder.

## Authorized data sources

- Maintain a private register with the platform, owner, authorization reference, permitted fields, acquisition method, translation rights, permitted destinations, update frequency and expiration. Compare CUCAS, SICAS and China Admissions for gaps. For each licensed feed, test a sample and record how it maps to an existing university, program and intake.
- Use official university material for eligibility, funding, application dates and application links. Terms and permissions for third-party descriptions apply to the website and both app stores. When the supplied permission does not cover a source or a field, follow the lead to the institution and capture the official evidence.
- Stage authenticated snapshots containing the same manifest, index, detail, translation and last-good paths. Deploy the private snapshot reader with its own read token in a test environment and compare revisions, visible counts, confirmed amounts, translations and withdrawal behavior. Test a failed refresh with the private origin selected. Switch production after the readback and change the publisher destination before discontinuing the public feed. Treat copies of previously released files as already distributed.

[CUCAS usage terms](https://www.cucas.cn/server/details?id=676&lang=en) · [SICAS usage terms](https://www.sicas.com.cn/About/Terms-of-Use-78.html) · [China Admissions usage terms](https://www.china-admissions.com/terms-and-conditions/)

## Recruitment and follow-through

- Ask participating group admins to invite students to a small moderated trial, and offer a separate opt-in for follow-up. Use a distinct group campaign label without usernames or phone numbers. Use the brand Instagram profile to direct visitors to the same English match page.
- Give ten participants across degree and non-degree routes the same mobile tasks on each product under comparison. Include a low-budget English master's, a stated deadline, an ambiguous English-medium exemption and an applicable annual scholarship. Record correct completion, time to the first actionable result and where participants hesitate. Send recurring gaps to the cloud collection queue.
- Offer the existing consultation form after a useful result. For the paid trial, confirm the adviser, quoted fee, response time, deliverable and refund terms before taking payments. Track visits, completed matches, saves or official link opens, repeat visits, opt-in requests and completed paid consultations as counts with denominators.
- Submit iOS and Android clients after the web pilot. Use the same catalogue and account contracts. Verify system share-sheet import, offline saved items, reminders, report and deletion flows. Configure Apple and Google developer accounts and complete platform privacy declarations before submission.
