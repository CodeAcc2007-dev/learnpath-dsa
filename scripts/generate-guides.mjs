import { readFileSync, writeFileSync } from "node:fs";
const root = new URL("../", import.meta.url),
  c = JSON.parse(readFileSync(new URL("src/dsa/catalog.json", root)));
const byId = new Map(c.modules.map((m) => [m.id, m])),
  probs = new Map(c.problems.map((p) => [p.id, p]));
const question = (id) =>
  `[${id}. ${probs.get(id).title}](${probs.get(id).url})`;
let out = `# C++ DSA curriculum\n\n${c.counts.patterns} patterns · ${c.counts.coreProblems} unique core problems · ${c.counts.allProblems - c.counts.coreProblems} optional additions. Study concepts and prerequisites, not playlist completion. This map accompanies the interactive course and the [90-session plan](SESSION_PLAN.md).\n\n`;
for (const level of c.levels) {
  out += `## ${level}\n\n`;
  for (const m of c.modules.filter((x) => x.level === level)) {
    out += `### ${m.title}\n\n${m.optional ? "Optional branch. " : ""}**Before this:** ${m.prerequisites.map((id) => byId.get(id).title).join("; ") || "Basic C++ familiarity"}.\n\n${m.concept}\n\n**Invariant:** ${m.invariant}\n\n**Read:**\n\n${m.readings.map((r) => `- [${r.title}](${r.url}) — ${r.focus}`).join("\n")}\n\n`;
    out += m.slides.length
      ? `**CS101 support:** ${m.slides.map((s) => `[Lecture ${s.lecture}, PDF pages ${s.startPage}–${s.endPage}](../public/slides/${s.file}#page=${s.startPage})`).join("; ")}. Supporting prerequisites/examples, not full coverage of the pattern.\n\n`
      : "**CS101:** no matching handout assigned; use the dedicated sources.\n\n";
    out += m.videos.length
      ? `**Selected video:**\n\n${m.videos.map((v) => `- [${v.title}](https://www.youtube.com/watch?v=${v.videoId}&t=${v.start}s) (${v.creator})${v.end ? `, assigned ${Math.floor(v.start / 60)}:${String(v.start % 60).padStart(2, "0")}–${Math.floor(v.end / 60)}:${String(v.end % 60).padStart(2, "0")}` : ""}. ${v.focus} ${v.role}`).join("\n")}\n\n`
      : "**Video:** reading-led unit; none required.\n\n";
    out += `**Core:** ${m.core.map(question).join(" · ") || "Local two-node pointer/lifetime lab, then linked-list practice later"}.\n\n**Reinforcement:** ${m.extra.map(question).join(" · ") || "Use the core reattempts before adding volume"}.\n\n**Self-check:** ${m.selfCheck.join(" ")}\n\n`;
  }
}
writeFileSync(new URL("docs/CURRICULUM.md", root), out);
let plan =
  "# 90-session companion\n\nOne row is one roughly two-hour study day, in sequence. Read Start here in the app first. Use 15 minutes for retrieval, 25 for the concept/source, 65 for attempts and 15 for notes. Practice/review sessions reuse their earlier lesson only to repair a gap. Split longer lessons and hard problems; carry unfinished work forward. No source/video needs to be completed merely to check a box.\n\nThe linked curriculum section provides the exact readings, videos, chapters and slide pages for each learning/practice row. Mixed-review rows intentionally omit the pattern in the app; the printable map names the source for reference. Logged sessions never automatically mark problems solved.\n\n| Session | Type | Lesson and source set | Problems / task |\n| --- | --- | --- | --- |\n";
for (const s of c.sessions) {
  const m = byId.get(s.moduleId),
    anchor = m.title
      .toLowerCase()
      .replace(/[^\w\s-]/g, "")
      .replace(/\s+/g, "-");
  plan += `| ${s.number} | ${s.kind} | [${m.title}](CURRICULUM.md#${anchor}) | ${s.problemIds.map(question).join("; ") || "Draw and code a local pointer/node experiment; explain lifetimes"} |\n`;
}
plan +=
  "\n## After the course\n\nUse the remaining weeks before interviews for unseen mixed questions and targeted repair. Explain a baseline, invariant, optimized approach, tests and complexity without a pattern label. Choose optional extensions from the curriculum only when relevant. Completing the calendar or a fixed number of problems does not certify readiness.\n";
writeFileSync(new URL("docs/SESSION_PLAN.md", root), plan);
console.log(
  "Wrote curriculum and 90-session companion from the same app catalog.",
);
