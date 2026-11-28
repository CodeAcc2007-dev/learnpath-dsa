import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { sessionPracticeModule } from "../src/dsa/session-target.ts";
import {
  emptyProgress,
  exportProgress,
  FILE_LIMIT,
  independentIds,
  isDue,
  mergeProgress,
  parseProgress,
  setAttempt,
  validSubmission,
} from "../src/dsa/progress.ts";
const rules = {
  id: "test-course",
  keys: new Set(["a:1", "b:1", "b:2"]),
  moduleIds: new Set(["a", "b"]),
  sessionIds: new Set(["1", "2"]),
};
const now = new Date("2026-11-28T06:00:00Z");
test("same problem in different patterns retains independent approach records and deduplicated totals", () => {
  let p = setAttempt(
    emptyProgress(rules.id),
    "a:1",
    { status: "independent" },
    now,
  );
  p = setAttempt(p, "b:1", { status: "with_help" }, now);
  assert.equal(p.attempts["a:1"]!.status, "independent");
  assert.equal(p.attempts["b:1"]!.status, "with_help");
  assert.deepEqual([...independentIds(p)], [1]);
  assert.deepEqual(p.studied, {});
  assert.deepEqual(p.sessions, {});
});
test("helped work returns earlier; retrieval dates do not reset on note edits", () => {
  let p = setAttempt(
    emptyProgress(rules.id),
    "a:1",
    { status: "with_help" },
    now,
  );
  assert.equal(p.attempts["a:1"]!.reviewAt, "2026-11-30T06:00:00.000Z");
  p = setAttempt(
    p,
    "a:1",
    { notes: "my invariant" },
    new Date("2026-11-29T06:00:00Z"),
  );
  assert.equal(p.attempts["a:1"]!.reviewAt, "2026-11-30T06:00:00.000Z");
  assert.equal(isDue(p.attempts["a:1"]!, now.getTime()), false);
  assert.equal(
    isDue(p.attempts["a:1"]!, new Date("2026-11-30T06:00:00Z").getTime()),
    true,
  );
  p = setAttempt(p, "a:1", { status: "independent" }, now);
  assert.equal(p.attempts["a:1"]!.reviewAt, "2026-12-05T06:00:00.000Z");
  p = setAttempt(p, "a:1", { status: "revisit" }, now);
  assert.equal(isDue(p.attempts["a:1"]!, now.getTime()), true);
});
test("friend export strips personal data and cannot be restored as a personal backup", () => {
  const p = setAttempt(
    emptyProgress(rules.id),
    "a:1",
    {
      notes: "private",
      submission: "https://leetcode.com/submissions/detail/123/",
      status: "independent",
    },
    now,
  );
  const peer = exportProgress(p, "peer");
  assert.equal(peer.attempts["a:1"]!.notes, "");
  assert.equal(peer.attempts["a:1"]!.submission, "");
  assert.equal(p.attempts["a:1"]!.notes, "private");
  assert.doesNotThrow(() => parseProgress(JSON.stringify(peer), rules, "peer"));
  assert.throws(() => parseProgress(JSON.stringify(peer), rules, "backup"));
  assert.throws(() => mergeProgress(p, peer));
});
test("backup merge preserves newer attempts and completion from either copy", () => {
  let old = setAttempt(
    emptyProgress(rules.id),
    "a:1",
    { status: "with_help", notes: "old" },
    now,
  );
  old.studied.a = true;
  old.sessions["1"] = true;
  let current = setAttempt(
    emptyProgress(rules.id),
    "a:1",
    { status: "independent", notes: "new" },
    new Date("2026-12-01T00:00:00Z"),
  );
  current.studied.b = true;
  current.sessions["2"] = true;
  const merged = mergeProgress(
    current,
    parseProgress(
      JSON.stringify(exportProgress(old, "backup")),
      rules,
      "backup",
    ),
  );
  assert.equal(merged.attempts["a:1"]!.notes, "new");
  assert.deepEqual(merged.studied, { b: true, a: true });
  assert.deepEqual(merged.sessions, { "1": true, "2": true });
});
test("malformed, unrelated, dangerous and oversized imports are rejected atomically", () => {
  const valid = exportProgress(
    setAttempt(emptyProgress(rules.id), "a:1", { status: "attempted" }, now),
    "backup",
  );
  const corruptions = [
    {},
    { ...valid, version: 2 },
    { ...valid, curriculumId: "other" },
    { ...valid, attempts: { "unknown:9": valid.attempts["a:1"] } },
    { ...valid, studied: { unknown: true } },
    { ...valid, sessions: { 99: true } },
    {
      ...valid,
      attempts: { "a:1": { ...valid.attempts["a:1"], status: "constructor" } },
    },
    {
      ...valid,
      attempts: {
        "a:1": { ...valid.attempts["a:1"], submission: "javascript:alert(1)" },
      },
    },
    {
      ...valid,
      attempts: { "a:1": { ...valid.attempts["a:1"], reviewAt: "never" } },
    },
  ];
  for (const x of corruptions)
    assert.throws(() => parseProgress(JSON.stringify(x), rules, "backup"));
  assert.throws(() => parseProgress("{", rules, "backup"));
  assert.throws(
    () => parseProgress(" ".repeat(FILE_LIMIT + 1), rules, "backup"),
    /smaller than 5 MB/,
  );
  assert.throws(() =>
    parseProgress(
      '{"version":1,"curriculumId":"test-course","kind":"backup","exportedAt":"2026-11-28","attempts":{},"studied":{"__proto__":true},"sessions":{}}',
      rules,
      "backup",
    ),
  );
  assert.equal(({} as Record<string, unknown>).polluted, undefined);
});
test("submission URLs cannot inject another protocol, host or credentials", () => {
  for (const url of [
    "javascript:alert(1)",
    "https://leetcode.com.evil.test/submissions/1",
    "http://leetcode.com/submissions/1",
    "https://user:pass@leetcode.com/submissions/1",
    "https://leetcode.com/problems/two-sum/",
  ])
    assert.equal(validSubmission(url), false);
  assert.equal(
    validSubmission("https://leetcode.com/submissions/detail/123/"),
    true,
  );
  assert.equal(validSubmission(""), true);
});
test("same-result independent retrieval advances the review without changing other approaches", () => {
  let p = setAttempt(
    emptyProgress(rules.id),
    "a:1",
    { status: "independent" },
    new Date("2026-11-01T00:00:00Z"),
  );
  assert.equal(
    isDue(p.attempts["a:1"]!, new Date("2026-11-10T00:00:00Z").getTime()),
    true,
  );
  p = setAttempt(
    p,
    "a:1",
    { status: "independent" },
    new Date("2026-11-10T00:00:00Z"),
  );
  assert.equal(p.attempts["a:1"]!.reviewAt, "2026-11-17T00:00:00.000Z");
  assert.equal(
    isDue(p.attempts["a:1"]!, new Date("2026-11-10T00:00:00Z").getTime()),
    false,
  );
  assert.equal(p.attempts["b:1"], undefined);
});
test("real repeated-problem sessions preserve prefix and recursive approach targets", () => {
  const c = JSON.parse(
    readFileSync(new URL("../src/dsa/catalog.json", import.meta.url), "utf8"),
  );
  const prefix = c.sessions.find(
    (s: { moduleId: string; problemIds: number[] }) =>
      s.moduleId === "prefix" && s.problemIds.includes(1480),
  );
  const recursion = c.sessions.find(
    (s: { moduleId: string; problemIds: number[] }) =>
      s.moduleId === "recursion" && s.problemIds.includes(344),
  );
  assert(prefix);
  assert(recursion);
  assert.equal(
    sessionPracticeModule(prefix.moduleId, 1480, c.modules),
    "prefix",
  );
  assert.equal(
    sessionPracticeModule(recursion.moduleId, 344, c.modules),
    "recursion",
  );
  assert.equal(sessionPracticeModule("cpp", 199, c.modules), "tree-bfs");
  assert.throws(() => sessionPracticeModule("cpp", 999999, c.modules));
});
