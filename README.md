# LearnPath DSA — Striver video course

The same **dark, video-first LearnPath player**, packaged with DSA only. Watch Striver, open the matching GeeksforGeeks readings, then solve the assigned LeetCode or public GFG exercises. There is no generated teaching article, AI service, friend page or shared-progress feature.

The selected path has **113 lessons, 38 sections, 118 unique LeetCode problems and 7 public GFG exercises**, organised as Beginner, Intermediate and Advanced. All videos are by **Striver / take U forward**, from his official A2Z, recursion, trie and bit-manipulation playlists. Full original playlists remain linked in the player.

## Run

Install [Node.js](https://nodejs.org/) 22.12 or newer (Node 22 tested), then:

```bash
git clone https://github.com/CodeAcc2007-dev/learnpath-dsa.git
cd learnpath-dsa
npm ci
npm start
```

Open **http://127.0.0.1:5174/**. Keep the terminal running; Ctrl+C stops it. If that port is occupied, use `npm start -- --port 5175` and open the printed URL. You can also download the GitHub ZIP, extract it, then run `npm ci` and `npm start` in the folder containing `package.json`.

No Python, backend, database, API key or account connection is needed to run the app. Progress stays in this browser profile and origin; clearing browser data or changing ports/computers starts a separate record. Each person runs their own copy and coordinates independently. LeetCode and GFG accounts remain on those sites.

## Use the course

Open **DSA in C++ · Striver** from My learning. The video comes first, with the familiar LearnPath curriculum alongside it. Below it:

- **Overview:** the original lesson link, current section and short source-based focus note where helpful.
- **Reading material:** the exact GFG articles, optional CS101 handout pages and the study sequence.
- **Practice:** questions assigned to the selected lecture, with direct links and the normal completion checkbox.
- **Playlists:** the original Striver source playlists.

Suggested segments use verified creator chapter boundaries. For your C++ refresher, the default suggestion is **51:31–81:34**, functions and reference/value parameters. STL vectors use **10:04–30:26**. Priority queues use **35:57–38:50** of that same STL video. Uncheck **Use suggested segment** to watch the full video. Other focus notes name the relevant concept without inventing timestamps. You decide what to skip.

The priority-queue segment teaches the C++ interface; the linked GFG heap article covers representation and heap operations. It is not presented as a separate Striver heapify lecture.

The [study sequence](public/course/study-plan.md) lists every lecture and question link. Use roughly two hours per session: retrieval, the video or suggested part, an independent attempt and a short review. Add a revision session after each six lessons, and split longer work. The first month is for foundations; completing the whole selected path can take three to five months depending on prior knowledge and skipped refreshers. This is not a promise to master every algorithm in one month.

GFG exercises included here were checked as public standalone problems without a paid-course dependency. GFG requires a free sign-in to Compile & Run or Submit. Premium author-solution features may differ. LeetCode is the judge for its questions; checkmarks in LearnPath are self-reported.

## Sources and maintenance

The [GFG guide](https://www.geeksforgeeks.org/dsa/dsa-tutorial-learn-data-structures-and-algorithms/) supplies the reading references. Explanations and C++ examples stay on the original authors' pages; they are not copied into the app. Video titles, creators, durations and assigned chapters come from official YouTube metadata. See [source audit](docs/SOURCES.md) and [verification](docs/VERIFICATION.md).

```bash
npm run check
npm run build
npm run preview
```

`check` runs source/assignment integrity checks, progress tests, lint and the production build. `preview` serves the built app on the URL printed in the terminal. Opening `dist/index.html` directly is unsupported. A static host can serve `dist/`; no server functions are needed.

To rebuild the curated catalog after editing source mappings, use Python 3 with `python scripts/build_video_course.py`, then `npm run check`. The authoring script uses checked metadata and standard-library Python, not Gemini. Normal study does not need Python. `scripts/sync_shared_ui.py --source PATH_TO_LEARNPATH_FRONTEND_SRC` exports only the shared UI allowlist; it excludes the personal app, backend and private resources.

The personal LearnPath remains a separate local application. This repository contains no personal database, ML/DL playlist data, book catalog, private practice files, credentials or browser progress. Its startup command does not start the personal app.

## Attribution

Application code retains [MIT](LICENSE); external creators retain their content rights. The 10 original CS101 handouts retain **CC BY-NC-SA 4.0**, with instructor attribution and file hashes in [third-party notices](THIRD_PARTY_NOTICES.md) and [manifest](docs/slides-manifest.json). Their license is not replaced by MIT.
