# LearnPath DSA

A standalone C++ DSA course for learning together: **37 patterns, 104 unique core LeetCode problems, 41 optional additions and a 90-session plan**. Organised into Beginner, Intermediate and Advanced. No backend, database, API key or AI subscription is required.

Each pattern connects a concept explanation, invariant, small trace, selected CS101 handout pages, focused readings/videos and LeetCode practice. Repeated problems have separate approach targets. Studied concepts, logged sessions and independent solves are different records.

## Run it

Install [Node.js](https://nodejs.org/) **22.12 or newer** (Node 22 LTS is tested), and Git. In a terminal:

```bash
git clone https://github.com/CodeAcc2007-dev/learnpath-dsa.git
cd learnpath-dsa
npm ci
npm start
```

Open **http://127.0.0.1:5174/#dsa**. Keep the terminal running. Press Ctrl+C to stop it. If port 5174 is occupied, stop the other copy or use `npm start -- --port 5175` and open that port. Different ports have separate browser progress: export a backup before moving.

From a downloaded ZIP, extract it, open a terminal in the folder containing `package.json`, then run `npm ci` and `npm start`. Node is the only application runtime; Python is only needed if editing/rebuilding curriculum source.

For a local production build:

```bash
npm run build
npm run preview
```

Use the preview URL printed by Vite. Opening `dist/index.html` directly as a file is not supported. Deploy the contents of `dist/` to any ordinary static host; hash routing and relative asset paths support subdirectories. No server-side functions are needed. Hosting is separate from the local start instructions.

## Start studying

1. Read **Start here** in the app. Refresh C++ quickly if the small tasks are comfortable; give pointers, memory and linked nodes extra attention.
2. Follow the pattern order. Read the authored concept, draw the trace, inspect the assigned slide pages and use the selected reading/video focus. Do not finish an entire playlist first.
3. Open the assigned problem on LeetCode and choose C++. Build a baseline, state an invariant and attempt the implementation yourself. After 20–30 minutes without progress, take one targeted hint and record the help honestly.
4. Reattempt due problems from an empty editor. Explain edge cases and complexity. An accepted submission is not automatically an independent solve.

The [curriculum](docs/CURRICULUM.md) gives the complete pattern/resource map. The [session plan](docs/SESSION_PLAN.md) names the lesson and question links for each of 90 roughly two-hour study days. The app contains both, with personal progress tracking. The plan is a sequence, not a promise that every learner finishes every topic in 90 consecutive calendar days.

The first month builds foundations; continue through the later patterns and retrieval over months two and three. With interviews three to five months away, reserve the remaining weeks for unseen mixed questions, timed explanations and target-role gaps. This covers the major core interview families, not all algorithms or every interview requirement. There is no requirement to complete a 500-question sheet.

## Learn with a friend

Both learners clone the same repository and agree on the next sessions. Attempt separately, then discuss the reasoning rather than exchange a complete solution first.

In **Study together**, export a **friend snapshot** and send it to your friend yourself. They import it for side-by-side comparison. Snapshots omit personal notes and submission links; they never overwrite the importing learner's progress. This is file exchange, not live synchronization. No account connection or shared database is involved.

Use **Export personal backup** to move your own results to another browser or computer. It includes your notes and submission links, so keep it private. **Restore personal backup** merges newer attempt records and preserves completed concepts/sessions from either copy. Old backups do not erase newer results.

Progress lives in localStorage for that browser profile and origin. Clearing browser data removes it. Separate profiles are needed for separate learners on one computer. Back up regularly. `git pull` updates source but does not carry your browser progress to another machine. LeetCode login/submissions happen on LeetCode; the app does not authenticate with or scrape your account.

## Maintain or verify

```bash
npm run check
```

Runs curriculum integrity checks, progress/backup tests, lint and TypeScript/production build. Tests cover separate approach records, unique counts, review dates, privacy of friend snapshots, backup conflict handling and invalid imports/links.

To edit the course, change `scripts/lesson_notes.py` and `scripts/build_curriculum.py`, then install the optional authoring dependency and regenerate:

```bash
python -m venv .venv
source .venv/bin/activate
pip install -r requirements-authoring.txt
python scripts/build_curriculum.py
npm run docs
npm run check
```

On Windows activate with `.venv\Scripts\activate`. Normal use does **not** need these Python steps. Original handouts are already bundled; the generator can read them from `public/slides` without access to the author's computer. Preserve stable pattern/problem IDs when changing content. If changing the export schema or meaning of existing IDs, version the curriculum and add a migration rather than silently reinterpreting progress.

External reading/video links require internet and can change. YouTube loads only on request; each video has an external fallback. The source audit checks official metadata and published chapter boundaries, not every video transcript or regional playback restriction. See [verification](docs/VERIFICATION.md) for the exact validation boundary.

## Licenses and attribution

Application code and original teaching notes: [MIT](LICENSE). **CS101 handouts retain CC BY-NC-SA 4.0 and their original author credits.** They are not relicensed under MIT. See [third-party notices](THIRD_PARTY_NOTICES.md) and the [handout hash manifest](docs/slides-manifest.json). External videos, articles and LeetCode statements remain on their creators' sites; their full content is not copied here.

This edition contains DSA only. It does not include an existing LearnPath database, ML/DL playlists, personal progress, credentials, caches or a C++ execution service.
