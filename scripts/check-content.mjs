import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { createHash } from "node:crypto";
const c = JSON.parse(
  readFileSync(new URL("../src/dsa/catalog.json", import.meta.url)),
);
const slides = JSON.parse(
  readFileSync(new URL("../docs/slides-manifest.json", import.meta.url)),
);
const videos = JSON.parse(
  readFileSync(new URL("../docs/video-audit.json", import.meta.url)),
);
const ids = new Set(),
  keys = new Set(),
  problems = new Map(c.problems.map((p) => [p.id, p]));
assert.deepEqual(c.levels, ["Beginner", "Intermediate", "Advanced"]);
for (const m of c.modules) {
  assert(!ids.has(m.id), `Duplicate pattern ${m.id}`);
  for (const p of m.prerequisites)
    assert(ids.has(p), `Prerequisite ${p} must precede ${m.id}`);
  ids.add(m.id);
  for (const field of [
    "concept",
    "recogniseWhen",
    "invariant",
    "complexity",
    "practiceFocus",
  ])
    assert(m[field]?.length > 35, `${m.id} lacks ${field}`);
  for (const field of ["steps", "trace", "pitfalls", "selfCheck", "readings"])
    assert(m[field]?.length >= 1, `${m.id} lacks ${field}`);
  for (const p of m.practice) {
    assert(problems.has(p.problemId), `${m.id} unknown problem ${p.problemId}`);
    const k = `${m.id}:${p.problemId}`;
    assert(!keys.has(k));
    keys.add(k);
  }
  for (const r of m.readings) assert.equal(new URL(r.url).protocol, "https:");
  for (const v of m.videos) {
    assert(/^[\w-]{11}$/.test(v.videoId));
    assert(v.start >= 0);
    if (v.end) assert(v.end > v.start);
    const audit = videos.find((x) => x.id === v.videoId);
    assert(audit?.title && !audit.error, `Unverified video ${v.videoId}`);
    assert(
      !/teaser|#shorts/i.test(audit.title),
      `Teaser is not a lesson: ${audit.title}`,
    );
  }
  for (const s of m.slides) {
    const ref = slides.find((x) => x.file === s.file);
    assert(ref);
    assert(
      s.startPage >= 1 &&
        s.endPage >= s.startPage &&
        s.endPage <= ref.pageCount,
    );
  }
}
for (const p of c.problems) {
  assert.equal(new URL(p.url).hostname, "leetcode.com");
  assert(/^https:\/\/leetcode\.com\/problems\/[a-z0-9-]+\/$/.test(p.url));
  assert(p.title.length > 2);
}
assert.equal(c.sessions.length, 90);
const assigned = new Set();
for (const [i, s] of c.sessions.entries()) {
  assert.equal(s.number, i + 1);
  assert(ids.has(s.moduleId));
  assert.equal(s.minutes, 120);
  for (const p of s.problemIds) {
    assert(problems.has(p));
    assigned.add(p);
  }
}
const core = new Set(c.modules.flatMap((m) => m.core));
for (const id of core)
  assert(assigned.has(id), `Core problem ${id} never appears in the plan`);
assert.equal(core.size, c.counts.coreProblems);
assert.equal(c.problems.length, c.counts.allProblems);
assert.equal(ids.size, c.counts.patterns);
for (const s of slides) {
  const path = new URL("../public/slides/" + s.file, import.meta.url);
  assert(existsSync(path));
  assert.equal(
    createHash("sha256").update(readFileSync(path)).digest("hex"),
    s.sha256,
    `Original slide changed: ${s.file}`,
  );
  assert.equal(s.license, "CC BY-NC-SA 4.0");
}
console.log(
  `Content passed: ${ids.size} patterns, ${core.size} core / ${problems.size} unique problems, 90 sessions, ${slides.length} original handouts.`,
);
