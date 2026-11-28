# Verification record

Checked 28 November 2026. This records the scope of validation, not a promise that software or an external source cannot fail.

## Content and sources

- Manifest integrity checks pass: three levels, 37 patterns, prerequisite order, 104 unique core problems, 145 total unique problems and 90 sessions. Every core problem appears in the plan. Approach-specific repeats retain separate records and do not inflate unique totals.
- All 10 bundled CS101 PDFs match their original SHA-256 hashes. Assigned ranges were checked against handout text and page counts; blank/end pages and unrelated examples were removed from the assigned ranges. The PDFs themselves remain unmodified and retain CC BY-NC-SA 4.0 attribution.
- All 41 distinct assigned reading URLs returned HTTP 200 in the dated audit. This checks availability, not the correctness of every claim on each site.
- The 28 distinct selected YouTube IDs were checked against official oEmbed titles/authors. A DP teaser discovered during checking was replaced with the actual introduction. mycodeschool chapter ranges follow the creator's published full-course chapters. Worked solutions are distinguished from concept sources. Full transcripts and regional/embed playback availability are not certified.

## Code and progress

`npm run check` passes content checks, eight meaningful progress/session regression tests, lint, TypeScript checking and production build. Tests cover separate approach records, unique totals, review scheduling, same-result reattempts, note-only edits, friend snapshot privacy, backup merge conflicts, malformed/oversized imports and safe submission links.

## Browser evidence

Real browser checks at desktop 1280×720 and mobile 390×844 covered:

- Start here, pattern navigation, mobile menu, direct course links and reload.
- Recording a concept independently of its questions/session; storing an independent result and notes across reload.
- Rejection of a JavaScript submission URL with a visible error.
- Immediate revision flags and an imported due-independent retrieval fixture; recording the same independent result again removed it from the queue and survived reload.
- Exactly 90 session rows; checking a session does not solve its questions. Prefix LC1480 and recursive LC344 record links preserve the intended approach.
- Problem search with no results and filter reset.
- Friend snapshot download and import for comparison, without overwriting personal results.
- On-demand privacy-enhanced YouTube iframe and explicit external fallback. Mounting a player is not proof of successful playback in every environment.

These are browser viewport checks, not physical-phone acceptance. Personal progress is self-reported; no LeetCode judge/account integration was tested or claimed. Unit checks cover invalid-import atomicity and privacy more broadly than the browser smoke test. Storage read/write failure handling was inspected in source; browser storage quota exhaustion was not forced.

## Independent finish review

A fresh manual source/craft review checked the supplied desktop/mobile course captures, curriculum, export/privacy behavior and implementation. Two material findings were corrected: same-result retrieval scheduling and repeated-problem session links. The reviewer independently reran all eight tests and scored both resolved, with a scoped **ship** disposition. A later integration capture exposed global progress-bar styling; a scoped style correction isolates the DSA track/fill from the original app theme. The reviewer then inspected zero and nonzero integrated captures and scored this finding resolved with a scoped ship disposition.

The automated design detector could not execute because its installed launcher lacked executable permission. No detector pass is claimed. Visual/source review and standard lint/build are distinct checks. Design documentation and component examples were extracted from the final implemented system by a separate documenter.

## Original LearnPath preservation

The course was added as an independent lazy-loaded route and navigation entry. It opens inside the original frontend with its optional course backend stopped; a return link opens the existing workspace. No ML/DL course or database was removed. The original database, WAL and SHM hashes matched their pre-change values. The original frontend lint/build pass; its existing ML/PDF chunks still produce the pre-existing large-bundle warning. The existing backend-dependent ML/DL runtime was not revalidated while the backend was stopped.

## Distribution boundary

The public edition is restricted to DSA source, attributed handouts, metadata, tests and documentation. It excludes databases, existing course playlists, browser progress, credentials, caches, node_modules and local review captures. Public repository and clean-clone verification are recorded at release completion; the read-only CI workflow repeats the package checks without requiring account tokens or an AI service.

## Public clone release check

The public repository was cloned anonymously at commit `b9e85aaf67a6dd6e951a8cfb55d5c56a67b53773`. All 48 published files matched the release allowlist by SHA-256, with no extra tracked files. In that fresh clone, `npm ci`, `npm run check` and `npm start -- --port 5175` passed. The actual browser rendered the course with empty personal progress and no console errors; all 10 handouts were served with their original hashes. GitHub Actions also completed the read-only check workflow successfully for that code commit.
