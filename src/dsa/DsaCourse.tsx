import { useEffect, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  Check,
  ChevronRight,
  Download,
  ExternalLink,
  ListChecks,
  Menu,
  RotateCcw,
  Search,
  Users,
  X,
} from "lucide-react";
import {
  course,
  coreIds,
  modulesById,
  practiceKeys,
  problemsById,
  slideUrl,
} from "./course.ts";
import {
  emptyProgress,
  exportProgress,
  FILE_LIMIT,
  independentIds,
  isDue,
  mergeProgress,
  parseProgress,
  setAttempt,
  STORAGE_KEY,
  validSubmission,
} from "./progress.ts";
import { STATUS } from "./types.ts";
import { sessionPracticeModule } from "./session-target.ts";
import type {
  Attempt,
  Module,
  Practice,
  Progress,
  Status,
  Video,
} from "./types.ts";
import "./dsa.css";

const rules = {
  id: course.id,
  keys: practiceKeys,
  moduleIds: new Set(course.modules.map((m) => m.id)),
  sessionIds: new Set(course.sessions.map((s) => String(s.number))),
};
const href = (path = "") => `#dsa${path ? "/" + path : ""}`;
const moduleHref = (id: string) => href(`pattern/${id}`);
const date = (s: string) =>
  new Date(s).toLocaleDateString(undefined, {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
function Link({ url, children }: { url: string; children: React.ReactNode }) {
  return (
    <a href={url} target="_blank" rel="noreferrer">
      {children}
      <ArrowUpRight aria-hidden="true" size={15} />
      <span className="dsa-sr"> (opens in a new tab)</span>
    </a>
  );
}
function download(value: unknown, name: string) {
  const url = URL.createObjectURL(
    new Blob([JSON.stringify(value, null, 2) + "\n"], {
      type: "application/json",
    }),
  );
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = name;
  anchor.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
function readInitial(): { progress: Progress; error: string } {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return {
      progress: raw
        ? parseProgress(raw, rules, "backup")
        : emptyProgress(course.id),
      error: "",
    };
  } catch {
    return {
      progress: emptyProgress(course.id),
      error:
        "Saved progress could not be read. Existing storage has been left untouched. Export your current session before leaving; restore a valid backup to resume saving.",
    };
  }
}
export default function DsaCourse({
  embedded = false,
}: {
  embedded?: boolean;
}) {
  const [initial] = useState(readInitial);
  const [progress, setProgress] = useState(initial.progress);
  const [storageError, setStorageError] = useState(initial.error);
  const [storageBlocked, setStorageBlocked] = useState(Boolean(initial.error));
  const [route, setRoute] = useState(() =>
    window.location.hash.replace(/^#dsa\/?/, ""),
  );
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState("");
  const [peer, setPeer] = useState<Progress | null>(null);
  const [message, setMessage] = useState("");
  useEffect(() => {
    const sync = () => {
      setRoute(window.location.hash.replace(/^#dsa\/?/, ""));
      setMenu(false);
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  useEffect(() => {
    if (storageBlocked) return;
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(exportProgress(progress, "backup")),
      );
      setStorageError("");
    } catch {
      setStorageError(
        "Your browser could not save progress. This session still works; export a backup before closing this page.",
      );
    }
  }, [progress, storageBlocked]);
  useEffect(() => {
    document.title = `DSA in C++ · LearnPath`;
  }, []);
  const update = (key: string, patch: Partial<Attempt>) =>
    setProgress((p) => setAttempt(p, key, patch));
  const solved = [...independentIds(progress)].filter((id) =>
    coreIds.has(id),
  ).length;
  const studied = Object.values(progress.studied).filter(Boolean).length;
  const due = Object.entries(progress.attempts).filter(([, a]) => isDue(a));
  const nextModule =
    course.modules.find((m) => !m.optional && !progress.studied[m.id]) ||
    course.modules[0]!;
  const currentModule = route.startsWith("pattern/")
    ? modulesById.get(route.split("/")[1]!)
    : undefined;
  const nav = [
    ["", "Start here", BookOpen],
    ["plan", "90-session plan", CalendarDays],
    ["practice", "Problem library", ListChecks],
    ["review", "Revision", RotateCcw],
    ["together", "Study together", Users],
    ["sources", "Sources & coverage", ExternalLink],
  ] as const;
  async function importFile(file: File | undefined, kind: "backup" | "peer") {
    if (!file) return;
    try {
      if (file.size > FILE_LIMIT)
        throw new Error("Choose a file smaller than 5 MB.");
      const parsed = parseProgress(await file.text(), rules, kind);
      if (kind === "peer") {
        setPeer(parsed);
        setMessage(
          "Friend snapshot loaded for comparison. Your progress has not changed.",
        );
      } else {
        setProgress((p) => mergeProgress(p, parsed));
        setStorageBlocked(false);
        setMessage(
          "Backup merged. Newer attempts and completed lessons/sessions have been preserved.",
        );
      }
    } catch (e) {
      setMessage(
        e instanceof Error ? e.message : "This file could not be imported.",
      );
    }
  }
  const exportFile = (kind: "backup" | "peer") => {
    download(
      exportProgress(progress, kind),
      `learnpath-dsa-${kind}-${new Date().toISOString().slice(0, 10)}.json`,
    );
    setMessage(
      kind === "peer"
        ? "Friend snapshot exported without personal notes or submission links."
        : "Personal backup exported, including your notes and submission links.",
    );
  };
  return (
    <div className="dsa-app">
      <a
        className="dsa-skip"
        href="#dsa-content"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById("dsa-content")?.focus();
        }}
      >
        Skip to content
      </a>
      <header className="dsa-mobile">
        <a href={href()}>
          <BookOpen size={20} /> LearnPath <span>DSA</span>
        </a>
        <button
          aria-label={menu ? "Close course menu" : "Open course menu"}
          aria-expanded={menu}
          onClick={() => setMenu(!menu)}
        >
          {menu ? <X /> : <Menu />}
        </button>
      </header>
      <aside
        className={`dsa-sidebar ${menu ? "is-open" : ""}`}
        aria-label="Course navigation"
      >
        <a className="dsa-brand" href={href()}>
          <BookOpen size={23} />
          <span>
            LearnPath<strong>DSA in C++</strong>
          </span>
        </a>
        <nav>
          {nav.map(([path, label, Icon]) => (
            <a
              key={path}
              href={href(path)}
              aria-current={route === path ? "page" : undefined}
            >
              <Icon size={18} />
              <span>{label}</span>
              {path === "review" && due.length > 0 && (
                <small>{due.length}</small>
              )}
            </a>
          ))}
        </nav>
        <div className="dsa-course-nav">
          <p>Course patterns</p>
          {course.levels.map((level) => (
            <details key={level} open>
              <summary>
                {level}
                <span>
                  {course.modules.filter((m) => m.level === level).length}
                </span>
              </summary>
              <div>
                {course.modules
                  .filter(
                    (m) =>
                      m.level === level &&
                      (!search ||
                        m.title.toLowerCase().includes(search.toLowerCase())),
                  )
                  .map((m) => (
                    <a
                      key={m.id}
                      href={moduleHref(m.id)}
                      aria-current={
                        currentModule?.id === m.id ? "page" : undefined
                      }
                    >
                      <span
                        className={`dsa-dot ${progress.studied[m.id] ? "is-studied" : ""}`}
                      />
                      {m.title}
                      {m.optional && <small>Optional</small>}
                    </a>
                  ))}
              </div>
            </details>
          ))}
        </div>
        <div className="dsa-sidebar-bottom">
          <span>
            {solved} / {course.counts.coreProblems} core problems independent
          </span>
          <progress
            aria-label="Core problems solved independently"
            value={solved}
            max={course.counts.coreProblems}
          />
          <p>Saved in this browser. Back up regularly.</p>
          {embedded && <a href="#learning">← Other LearnPath courses</a>}
        </div>
      </aside>
      <div className="dsa-workspace">
        <div className="dsa-toolbar">
          <label className="dsa-search">
            <Search size={17} />
            <input
              aria-label="Find a course pattern"
              placeholder="Find a pattern…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </label>
          <a
            href={href("together")}
            className="dsa-quiet"
            aria-label="Study together"
          >
            <Users size={17} />
            <span>Study together</span>
          </a>
          <button
            className="dsa-quiet"
            aria-label="Back up progress"
            onClick={() => exportFile("backup")}
          >
            <Download size={17} />
            <span>Back up progress</span>
          </button>
        </div>
        {search && (
          <div className="dsa-search-results">
            <strong>Matching patterns</strong>
            {course.modules
              .filter((m) =>
                m.title.toLowerCase().includes(search.toLowerCase()),
              )
              .map((m) => (
                <a
                  key={m.id}
                  href={moduleHref(m.id)}
                  onClick={() => setSearch("")}
                >
                  {m.title}
                  <ArrowRight size={15} />
                </a>
              ))}
            {!course.modules.some((m) =>
              m.title.toLowerCase().includes(search.toLowerCase()),
            ) && <p>No matching pattern. Try “tree”, “pointer” or “search”.</p>}
          </div>
        )}
        {storageError && (
          <div className="dsa-alert" role="alert">
            {storageError}
            <button onClick={() => exportFile("backup")}>
              Export this session
            </button>
          </div>
        )}
        {message && (
          <div className="dsa-notice" role="status">
            <span>{message}</span>
            <button aria-label="Dismiss message" onClick={() => setMessage("")}>
              <X size={17} />
            </button>
          </div>
        )}
        <main id="dsa-content" className="dsa-main" tabIndex={-1}>
          {route === "" && (
            <StartHere
              studied={studied}
              solved={solved}
              next={nextModule}
              progress={progress}
            />
          )}
          {currentModule && (
            <Lesson
              key={currentModule.id}
              module={currentModule}
              progress={progress}
              update={update}
              onStudied={() =>
                setProgress((p) => ({
                  ...p,
                  studied: {
                    ...p.studied,
                    [currentModule.id]: !p.studied[currentModule.id],
                  },
                }))
              }
            />
          )}
          {route === "plan" && (
            <Plan
              progress={progress}
              toggle={(n) =>
                setProgress((p) => ({
                  ...p,
                  sessions: { ...p.sessions, [n]: !p.sessions[n] },
                }))
              }
            />
          )}
          {route === "practice" && (
            <Library progress={progress} update={update} />
          )}
          {route === "review" && (
            <>
              <PageTitle
                title="Return without the hints"
                description="Revision checks what you can retrieve and explain. It is separate from watching a lesson or completing a study session."
              />
              <p className="dsa-reading">
                Helped and attempted problems return after two days; independent
                solves after seven. “Needs revision” returns immediately. These
                are reminders, not a spaced-repetition guarantee.
              </p>
              {due.length ? (
                due.map(([key]) => {
                  const [id, n] = key.split(":");
                  const m = modulesById.get(id!)!;
                  const p = m.practice.find((p) => p.problemId === Number(n))!;
                  return (
                    <ProblemRow
                      key={key}
                      module={m}
                      practice={p}
                      progress={progress}
                      update={update}
                    />
                  );
                })
              ) : (
                <div className="dsa-empty">
                  <RotateCcw />
                  <h2>Nothing is due yet</h2>
                  <p>
                    Record an attempt in a pattern lesson. You can also mark any
                    problem “Needs revision” to bring it here.
                  </p>
                  <a href={href("practice")}>
                    Open the problem library <ArrowRight size={16} />
                  </a>
                </div>
              )}
            </>
          )}
          {route === "together" && (
            <Together
              progress={progress}
              peer={peer}
              exportFile={exportFile}
              importFile={importFile}
              clearPeer={() => setPeer(null)}
            />
          )}
          {route === "sources" && <Sources />}
          {!currentModule &&
            !["", "plan", "practice", "review", "together", "sources"].includes(
              route,
            ) && (
              <>
                <PageTitle
                  title="This lesson wasn’t found"
                  description="The course address may be incomplete or from another version."
                />
                <a href={href()}>Return to Start here</a>
              </>
            )}
        </main>
        <footer className="dsa-footer">
          <span>LearnPath · DSA in C++</span>
          <a href={href("sources")}>Sources, scope and attribution</a>
        </footer>
      </div>
    </div>
  );
}
function PageTitle({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <header className="dsa-page-title">
      <h1>{title}</h1>
      <p>{description}</p>
    </header>
  );
}
function StartHere({
  studied,
  solved,
  next,
  progress,
}: {
  studied: number;
  solved: number;
  next: Module;
  progress: Progress;
}) {
  return (
    <>
      <PageTitle
        title="Learn the idea. Then solve it yourself."
        description="A pattern-based DSA course for rebuilding your C++ foundations and preparing for interviews over the next three to five months."
      />
      <div className="dsa-start-action">
        <div>
          <h2>
            {studied ? "Continue your course" : "Start with the C++ refresher"}
          </h2>
          <p>
            {studied
              ? next.title
              : "Refresh the syntax you need, then spend extra care on reasoning, pointers and linked nodes."}
          </p>
        </div>
        <a className="dsa-button" href={moduleHref(next.id)}>
          {studied ? "Continue" : "Begin the course"}
          <ArrowRight size={17} />
        </a>
      </div>
      <div className="dsa-stats">
        <span>
          <strong>{studied}</strong> concepts studied
        </span>
        <span>
          <strong>
            {solved} / {course.counts.coreProblems}
          </strong>{" "}
          core problems independent
        </span>
        <span>
          <strong>
            {Object.values(progress.sessions).filter(Boolean).length} / 90
          </strong>{" "}
          sessions logged
        </span>
      </div>
      <section className="dsa-section">
        <h2>What to do first</h2>
        <ol className="dsa-instructions">
          <li>
            <strong>Refresh, don’t restart.</strong> Try the C++ refresher
            tasks. If you can write them comfortably, move on. Keep pointers and
            memory even if the syntax feels familiar.
          </li>
          <li>
            <strong>Follow the pattern order.</strong> Read the concept and
            trace, then the relevant slide pages and selected source. The
            written lesson is the spine; videos clarify a specific idea.
          </li>
          <li>
            <strong>Attempt before viewing solutions.</strong> Write examples, a
            correct baseline, an invariant and complexity. Take a small hint
            after 20–30 minutes without progress; implement the rest yourself.
          </li>
          <li>
            <strong>Record the truth.</strong> Mark helped work honestly,
            explain what you missed, and reattempt from an empty editor. An
            accepted submission is useful evidence, but does not prove
            independent understanding.
          </li>
        </ol>
      </section>
      <section className="dsa-section">
        <h2>A two-hour session</h2>
        <div className="dsa-time">
          <span>
            <strong>15 min</strong>Retrieve an earlier idea
          </span>
          <span>
            <strong>25 min</strong>Concept, trace and source
          </span>
          <span>
            <strong>65 min</strong>One or two attempts
          </span>
          <span>
            <strong>15 min</strong>Review and notes
          </span>
        </div>
        <p className="dsa-muted">
          Stop a long video once the assigned concept is clear. Split a hard
          problem or longer lesson across sessions. The{" "}
          <a href={href("plan")}>90-session plan</a> names the lesson and
          problems for each study day; unfinished work carries forward.
        </p>
      </section>
      <section className="dsa-section">
        <h2>Three stages, connected by prerequisites</h2>
        <div className="dsa-levels">
          {course.levels.map((level) => (
            <div key={level}>
              <h3>{level}</h3>
              <p>
                {level === "Beginner"
                  ? "C++ tools, reasoning, memory, arrays, hashing, recursion, search and linked structures."
                  : level === "Intermediate"
                    ? "Reusable array and pointer patterns, matrices, trees, heaps, backtracking and graph traversal."
                    : "Dependencies, connectivity, weighted graphs, greedy proofs, DP, tries, bits and combined structures."}
              </p>
              <a
                href={moduleHref(
                  course.modules.find((m) => m.level === level)!.id,
                )}
              >
                Open {level.toLowerCase()} <ArrowRight size={16} />
              </a>
            </div>
          ))}
        </div>
      </section>
      <section className="dsa-section">
        <h2>Coverage is a starting point for readiness</h2>
        <p className="dsa-reading">
          The core covers the main introductory and intermediate interview
          families, with advanced foundations and an optional extension branch.
          It is not “all of DSA,” and completing {course.counts.coreProblems}{" "}
          selected problems does not guarantee an interview result. Use unseen
          mixed problems to find gaps. You do not need to finish a 500-problem
          sheet first.
        </p>
        <p className="dsa-reading">
          First month: build foundations and independent habits. Months two and
          three: continue the patterns and revision. With interviews three to
          five months away, reserve the final weeks for mixed timed work,
          explaining tradeoffs aloud, and role-specific gaps. Keep ML study
          alongside this; DSA does not need to be completed before learning ML.
        </p>
        <a href={href("sources")}>
          Read the coverage and resource choices <ArrowRight size={16} />
        </a>
      </section>
    </>
  );
}
function Lesson({
  module: m,
  progress,
  update,
  onStudied,
}: {
  module: Module;
  progress: Progress;
  update: (key: string, patch: Partial<Attempt>) => void;
  onStudied: () => void;
}) {
  const index = course.modules.indexOf(m);
  const next = course.modules[index + 1];
  return (
    <>
      <div className="dsa-breadcrumb">
        <a href={href()}>Course</a>
        <ChevronRight size={14} />
        <span>{m.level}</span>
        {m.optional && <span>· Optional branch</span>}
      </div>
      <PageTitle title={m.title} description={m.recogniseWhen} />
      <div className="dsa-lesson-meta">
        <span>
          {m.core.length} core tasks · {m.extra.length} reinforcement
        </span>
        <label>
          <input
            type="checkbox"
            checked={Boolean(progress.studied[m.id])}
            onChange={onStudied}
          />{" "}
          I studied the concept
        </label>
      </div>
      {m.prerequisites.length > 0 && (
        <div className="dsa-prereqs">
          <strong>Before this pattern</strong>
          {m.prerequisites.map((id) => (
            <a key={id} href={moduleHref(id)}>
              {modulesById.get(id)!.title}
              {progress.studied[id] && <Check size={14} />}
            </a>
          ))}
          <small>Use these as a readiness check, not a locked gate.</small>
        </div>
      )}
      <section className="dsa-section">
        <h2>The concept</h2>
        <p className="dsa-reading">{m.concept}</p>
        <blockquote>
          <strong>The invariant</strong>
          {m.invariant}
        </blockquote>
        <h3>Build the reasoning</h3>
        <ol>
          {m.steps.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
        <h3>A small trace</h3>
        <div className="dsa-table-wrap">
          <table>
            <thead>
              <tr>
                <th>State</th>
                <th>Why it matters</th>
              </tr>
            </thead>
            <tbody>
              {m.trace.map((t) => (
                <tr key={t.state}>
                  <td>{t.state}</td>
                  <td>{t.explanation}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <h3>Cost and tradeoffs</h3>
        <p className="dsa-reading">{m.complexity}</p>
        <h3>Watch for these mistakes</h3>
        <ul>
          {m.pitfalls.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </section>
      <section className="dsa-section">
        <h2>Study sources</h2>
        <p className="dsa-muted">
          Use the assigned sections, not an entire playlist. CS101 slides
          refresh earlier foundations; many later patterns are new material.
        </p>
        {m.slides.length > 0 ? (
          <div className="dsa-resource-group">
            <h3>Your CS101 handouts</h3>
            {m.slides.map((s, i) => (
              <div className="dsa-resource" key={i}>
                <Link url={slideUrl(s.file, s.startPage)}>
                  Lecture {s.lecture} · PDF pages {s.startPage}–{s.endPage}
                </Link>
                <p>{s.relationship}</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="dsa-muted">
            No matching CS101 handout is assigned. Use the dedicated lesson and
            reading below.
          </p>
        )}
        <div className="dsa-resource-group">
          <h3>Read for the concept</h3>
          {m.readings.map((r) => (
            <div className="dsa-resource" key={r.url}>
              <Link url={r.url}>{r.title}</Link>
              <p>{r.focus}</p>
            </div>
          ))}
        </div>
        <div className="dsa-resource-group">
          <h3>Selected video{m.videos.length !== 1 ? "s" : ""}</h3>
          {m.videos.length ? (
            m.videos.map((v, i) => (
              <VideoLesson key={`${m.id}-${i}`} video={v} />
            ))
          ) : (
            <p className="dsa-muted">
              This unit is reading-led. Follow the explanation and trace above;
              no extra video is required.
            </p>
          )}
        </div>
      </section>
      <section className="dsa-section">
        <h2>Check your understanding</h2>
        <ul>
          {m.selfCheck.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
        <p className="dsa-muted">
          Move on when you can explain these without reading and can make a
          meaningful independent attempt. Return for help where the explanation
          still breaks.
        </p>
      </section>
      <section className="dsa-section">
        <h2>Practice on LeetCode</h2>
        <p className="dsa-reading">
          {m.practiceFocus} Open each problem in LeetCode and choose C++. Record
          results here yourself; this app does not read your submissions.
        </p>
        {m.practice.length ? (
          <>
            {m.practice
              .filter((p) => p.tier === "core")
              .map((p) => (
                <ProblemRow
                  key={p.problemId}
                  module={m}
                  practice={p}
                  progress={progress}
                  update={update}
                />
              ))}
            {m.extra.length > 0 && (
              <details className="dsa-extra">
                <summary>
                  Reinforcement and stretch · {m.extra.length}{" "}
                  {m.extra.length === 1 ? "problem" : "problems"}
                </summary>
                {m.practice
                  .filter((p) => p.tier === "reinforcement")
                  .map((p) => (
                    <ProblemRow
                      key={p.problemId}
                      module={m}
                      practice={p}
                      progress={progress}
                      update={update}
                    />
                  ))}
              </details>
            )}
          </>
        ) : (
          <div className="dsa-callout">
            This is a preparation lab: draw two nodes, trace pointer assignments
            and explain ownership. The first judged linked-list tasks arrive in
            “Following and changing linked nodes”.
          </div>
        )}
      </section>
      {next && (
        <a className="dsa-next" href={moduleHref(next.id)}>
          <span>
            Next pattern<strong>{next.title}</strong>
          </span>
          <ArrowRight />
        </a>
      )}
    </>
  );
}
function VideoLesson({ video: v }: { video: Video }) {
  const [playing, setPlaying] = useState(false);
  const start = `${Math.floor(v.start / 60)}:${String(v.start % 60).padStart(2, "0")}`;
  return (
    <div className="dsa-video">
      <div className="dsa-resource">
        <Link
          url={`https://www.youtube.com/watch?v=${v.videoId}&t=${v.start}s`}
        >
          {v.title}
        </Link>
        <p>
          {v.creator}
          {v.end
            ? ` · assigned chapter ${start}–${Math.floor(v.end / 60)}:${String(v.end % 60).padStart(2, "0")}`
            : ""}
        </p>
        <p>{v.focus}</p>
        <small>{v.role}</small>
      </div>
      <button
        className="dsa-secondary"
        onClick={() => setPlaying(!playing)}
        aria-expanded={playing}
      >
        {playing ? "Close video" : "Load video here"}
      </button>
      {playing && (
        <>
          <iframe
            title={v.title}
            src={`https://www.youtube-nocookie.com/embed/${v.videoId}?start=${v.start}${v.end ? "&end=" + v.end : ""}`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
          />
          <p className="dsa-muted">
            If the player is blocked, use the YouTube link above. A loaded video
            does not mark the concept or practice complete.
          </p>
        </>
      )}
    </div>
  );
}
function ProblemRow({
  module: m,
  practice: p,
  progress,
  update,
}: {
  module: Module;
  practice: Practice;
  progress: Progress;
  update: (key: string, patch: Partial<Attempt>) => void;
}) {
  const problem = problemsById.get(p.problemId)!,
    key = `${m.id}:${p.problemId}`,
    a = progress.attempts[key];
  const [submission, setSubmission] = useState(a?.submission || "");
  const [error, setError] = useState("");
  useEffect(() => setSubmission(a?.submission || ""), [a?.submission]);
  return (
    <details
      className={`dsa-problem ${a?.status === "independent" ? "is-independent" : ""}`}
    >
      <summary>
        <span className="dsa-problem-number">{p.problemId}</span>
        <span className="dsa-problem-title">
          {problem.title}
          <small>
            {m.title} · {p.tier === "core" ? "Core" : "Reinforcement"}
          </small>
        </span>
        <span className={`dsa-status status-${a?.status || "not_started"}`}>
          {STATUS[a?.status || "not_started"]}
        </span>
        <ChevronRight size={17} />
      </summary>
      <div className="dsa-problem-body">
        <Link url={problem.url}>Open {problem.title} on LeetCode</Link>
        <p>
          <strong>Approach target:</strong> {p.approach}
        </p>
        <div className="dsa-form-row">
          <label>
            Attempt result
            <select
              value={a?.status || "not_started"}
              onChange={(e) =>
                update(key, { status: e.target.value as Status })
              }
            >
              {Object.entries(STATUS).map(([k, v]) => (
                <option key={k} value={k}>
                  {v}
                </option>
              ))}
            </select>
          </label>
          <span className="dsa-muted">
            {a?.reviewAt
              ? `Next review: ${date(a.reviewAt)}`
              : "A video or accepted submission alone does not set this result."}
          </span>
        </div>
        <div className="dsa-actions">
          <button
            className="dsa-secondary"
            disabled={
              !a || a.status === "not_started" || a.status === "revisit"
            }
            onClick={() => {
              if (a) update(key, { status: a.status });
            }}
          >
            Log this reattempt
          </button>
          <small className="dsa-muted">
            Choose the result of your new attempt. If it stays the same, use
            this button to schedule the next review. For “Needs revision”,
            choose a new outcome first.
          </small>
        </div>
        <label className="dsa-field">
          Reasoning and revision notes
          <textarea
            maxLength={8000}
            rows={3}
            placeholder="Baseline → invariant → improvement. What blocked you? Which edge case changed your approach?"
            value={a?.notes || ""}
            onChange={(e) => update(key, { notes: e.target.value })}
          />
        </label>
        <label className="dsa-field">
          Submission link (optional)
          <input
            type="url"
            value={submission}
            placeholder="https://leetcode.com/submissions/detail/…/"
            aria-invalid={Boolean(error)}
            onChange={(e) => {
              setSubmission(e.target.value);
              setError("");
            }}
            onBlur={() => {
              if (validSubmission(submission.trim())) {
                update(key, { submission: submission.trim() });
                setError("");
              } else
                setError(
                  "Use an HTTPS LeetCode /submissions/ link, or leave this empty.",
                );
            }}
          />
        </label>
        {error && (
          <p className="dsa-error" role="alert">
            {error}
          </p>
        )}
        <small className="dsa-muted">
          Notes and valid changes save automatically in this browser. Solves are
          self-reported; LeetCode is the judge.
        </small>
      </div>
    </details>
  );
}
function Plan({
  progress,
  toggle,
}: {
  progress: Progress;
  toggle: (n: number) => void;
}) {
  const [stage, setStage] = useState("all");
  return (
    <>
      <PageTitle
        title="Your 90-session study plan"
        description="One row is one roughly two-hour study day. Follow the order and carry unfinished work forward; this is a study sequence, not a calendar deadline."
      />
      <div className="dsa-callout">
        <strong>Learning day:</strong> 15 min retrieval · 25 min concept/source
        · 65 min attempts · 15 min notes. <strong>Practice/review day:</strong>{" "}
        use the source only to resolve a specific gap. Review rows deliberately
        hide the pattern labels for mixed practice.
      </div>
      <label className="dsa-filter">
        Show sessions
        <select value={stage} onChange={(e) => setStage(e.target.value)}>
          <option value="all">All stages</option>
          {course.levels.map((l) => (
            <option key={l}>{l}</option>
          ))}
          <option value="unfinished">Unfinished only</option>
        </select>
      </label>
      <div className="dsa-plan">
        {course.sessions
          .filter(
            (s) =>
              stage === "all" ||
              (stage === "unfinished"
                ? !progress.sessions[s.number]
                : modulesById.get(s.moduleId)!.level === stage),
          )
          .map((s) => {
            const m = modulesById.get(s.moduleId)!;
            const target = (id: number) =>
              modulesById.get(sessionPracticeModule(m.id, id, course.modules))!;
            const review = ["review", "checkpoint", "catch-up"].includes(
              s.kind,
            );
            return (
              <details key={s.number}>
                <summary>
                  <span className="dsa-day">
                    {String(s.number).padStart(2, "0")}
                  </span>
                  <span>
                    <strong>
                      {review
                        ? {
                            review: "Mixed revision",
                            checkpoint: "Independent checkpoint",
                            "catch-up": "Catch up and consolidate",
                          }[s.kind]
                        : m.title}
                    </strong>
                    <small>
                      {s.kind === "learn"
                        ? "Concept + practice"
                        : s.kind === "practice"
                          ? "Practice"
                          : "Retrieval + gap review"}{" "}
                      ·{" "}
                      {s.problemIds.length
                        ? s.problemIds.map((i) => `LC ${i}`).join(", ")
                        : "Local pointer lab"}
                    </small>
                  </span>
                  <span className="dsa-plan-state">
                    {progress.sessions[s.number] ? "Done" : "2 hr"}
                  </span>
                  <ChevronRight size={17} />
                </summary>
                <div className="dsa-session">
                  <p>{s.focus}</p>
                  {!review && (
                    <>
                      <a href={moduleHref(m.id)}>
                        Open lesson, exact slide pages and readings{" "}
                        <ArrowRight size={15} />
                      </a>
                      <p className="dsa-muted">
                        {m.videos.length
                          ? `Selected video: ${m.videos.map((v) => v.title).join("; ")}. Use the assigned focus and chapter range in the lesson.`
                          : "Reading-led lesson; no required video."}
                      </p>
                    </>
                  )}
                  {s.problemIds.length > 0 && (
                    <ul>
                      {s.problemIds.map((id) => (
                        <li key={id}>
                          <Link url={problemsById.get(id)!.url}>
                            {id}. {problemsById.get(id)!.title}
                          </Link>
                          {!review && (
                            <a
                              className="dsa-log-link"
                              href={moduleHref(target(id).id)}
                            >
                              Record attempt
                            </a>
                          )}
                        </li>
                      ))}
                    </ul>
                  )}
                  {review && (
                    <details>
                      <summary>
                        After attempting: reveal lesson links to record results
                      </summary>
                      <ul>
                        {s.problemIds.map((id) => (
                          <li key={id}>
                            <a href={moduleHref(target(id).id)}>
                              {problemsById.get(id)!.title} → {target(id).title}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </details>
                  )}
                  <label className="dsa-session-check">
                    <input
                      type="checkbox"
                      checked={Boolean(progress.sessions[s.number])}
                      onChange={() => toggle(s.number)}
                    />{" "}
                    Log this session as completed
                  </label>
                  <small className="dsa-muted">
                    Session completion does not mark problems solved or concepts
                    studied.
                  </small>
                </div>
              </details>
            );
          })}
      </div>
      <section className="dsa-section">
        <h2>After session 90</h2>
        <p>
          Spend the remaining weeks before interviews on unseen mixed questions,
          timed explanations and targeted repairs. On two days each week,
          attempt one question without its pattern label. Rebuild a weak topic
          before adding more volume. Pick optional extensions only where
          relevant.
        </p>
      </section>
    </>
  );
}
function Library({
  progress,
  update,
}: {
  progress: Progress;
  update: (key: string, patch: Partial<Attempt>) => void;
}) {
  const [query, setQuery] = useState(""),
    [level, setLevel] = useState("all"),
    [status, setStatus] = useState("all"),
    [tier, setTier] = useState("core");
  const rows = course.modules
    .flatMap((m) => m.practice.map((p) => ({ m, p })))
    .filter(({ m, p }) => {
      const problem = problemsById.get(p.problemId)!,
        a = progress.attempts[`${m.id}:${p.problemId}`];
      return (
        (level === "all" || m.level === level) &&
        (tier === "all" || p.tier === tier) &&
        (status === "all" || (a?.status || "not_started") === status) &&
        `${p.problemId} ${problem.title} ${m.title}`
          .toLowerCase()
          .includes(query.toLowerCase())
      );
    });
  return (
    <>
      <PageTitle
        title="Practice by pattern, then mix it up"
        description={`${course.counts.coreProblems} unique core problems and ${course.counts.allProblems - course.counts.coreProblems} optional additions. A repeated problem has a separate approach target and attempt record.`}
      />
      <div className="dsa-library-filters">
        <label>
          Find a problem
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Title, number or pattern"
          />
        </label>
        <label>
          Stage
          <select value={level} onChange={(e) => setLevel(e.target.value)}>
            <option value="all">All stages</option>
            {course.levels.map((l) => (
              <option key={l}>{l}</option>
            ))}
          </select>
        </label>
        <label>
          Result
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="all">All results</option>
            {Object.entries(STATUS).map(([k, v]) => (
              <option key={k} value={k}>
                {v}
              </option>
            ))}
          </select>
        </label>
        <label>
          Set
          <select value={tier} onChange={(e) => setTier(e.target.value)}>
            <option value="core">Core only</option>
            <option value="reinforcement">Reinforcement</option>
            <option value="all">Both sets</option>
          </select>
        </label>
      </div>
      <p className="dsa-muted">
        {rows.length} approach tasks match. Expand a row to open LeetCode and
        record your attempt.
      </p>
      {rows.length ? (
        rows.map(({ m, p }) => (
          <ProblemRow
            key={`${m.id}:${p.problemId}`}
            module={m}
            practice={p}
            progress={progress}
            update={update}
          />
        ))
      ) : (
        <div className="dsa-empty">
          <Search />
          <h2>No matching problems</h2>
          <p>
            Try a shorter search or broaden the stage, result and set filters.
          </p>
          <button
            className="dsa-secondary"
            onClick={() => {
              setQuery("");
              setLevel("all");
              setStatus("all");
              setTier("all");
            }}
          >
            Clear filters
          </button>
        </div>
      )}
    </>
  );
}
function Together({
  progress,
  peer,
  exportFile,
  importFile,
  clearPeer,
}: {
  progress: Progress;
  peer: Progress | null;
  exportFile: (kind: "backup" | "peer") => void;
  importFile: (
    file: File | undefined,
    kind: "backup" | "peer",
  ) => Promise<void>;
  clearPeer: () => void;
}) {
  return (
    <>
      <PageTitle
        title="Same course. Your own attempts."
        description="Share the DSA repository with your friend. Each of you runs the same curriculum and keeps progress in your own browser."
      />
      <section className="dsa-section">
        <h2>A simple routine together</h2>
        <ol>
          <li>
            Agree on the next one or two sessions. Read the same concept and
            attempt the questions separately before discussing solutions.
          </li>
          <li>
            Compare the reasoning: baseline, invariant, complexity and one
            failing test. Explain the missing step without sending a full
            solution immediately.
          </li>
          <li>
            Once a week, exchange friend snapshots and choose a mixed reattempt.
            If one of you is stuck, use a buffer session together before moving
            to new prerequisites.
          </li>
        </ol>
        <p className="dsa-muted">
          There are no accounts, shared database or live synchronization. A
          snapshot shows the moment it was exported. The same browser/origin
          shares local progress, so use separate browser profiles if sharing a
          computer.
        </p>
      </section>
      <section className="dsa-section">
        <h2>Share a friend snapshot</h2>
        <p>
          Includes attempt results, review dates, studied concepts and logged
          sessions. Personal notes and submission links are removed. Your friend
          imports it for comparison; it never merges into their results.
        </p>
        <div className="dsa-actions">
          <button className="dsa-button" onClick={() => exportFile("peer")}>
            <Download size={17} /> Export friend snapshot
          </button>
          <label className="dsa-upload">
            Import friend snapshot
            <input
              type="file"
              accept=".json,application/json"
              onChange={(e) => {
                void importFile(e.target.files?.[0], "peer");
                e.target.value = "";
              }}
            />
          </label>
        </div>
        {peer && (
          <div className="dsa-peer">
            <div>
              <strong>Snapshot exported {date(peer.exportedAt)}</strong>
              <button className="dsa-quiet" onClick={clearPeer}>
                Remove comparison
              </button>
            </div>
            <div className="dsa-table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Pattern</th>
                    <th>Your independent tasks</th>
                    <th>Friend’s independent tasks</th>
                  </tr>
                </thead>
                <tbody>
                  {course.modules
                    .filter((m) => !m.optional)
                    .map((m) => (
                      <tr key={m.id}>
                        <td>
                          <a href={moduleHref(m.id)}>{m.title}</a>
                        </td>
                        <td>
                          {
                            m.core.filter(
                              (id) =>
                                progress.attempts[`${m.id}:${id}`]?.status ===
                                "independent",
                            ).length
                          }{" "}
                          / {m.core.length}
                        </td>
                        <td>
                          {
                            m.core.filter(
                              (id) =>
                                peer.attempts[`${m.id}:${id}`]?.status ===
                                "independent",
                            ).length
                          }{" "}
                          / {m.core.length}
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </section>
      <section className="dsa-section">
        <h2>Back up or move your own progress</h2>
        <p>
          A personal backup includes private notes and submission links. Keep it
          for yourself. Restoring merges newer attempt records and preserves
          completed lessons and sessions from either copy.
        </p>
        <div className="dsa-actions">
          <button
            className="dsa-secondary"
            onClick={() => exportFile("backup")}
          >
            <Download size={17} /> Export personal backup
          </button>
          <label className="dsa-upload">
            Restore personal backup
            <input
              type="file"
              accept=".json,application/json"
              onChange={(e) => {
                void importFile(e.target.files?.[0], "backup");
                e.target.value = "";
              }}
            />
          </label>
        </div>
        <p className="dsa-muted">
          Moving between ports, computers or deployments creates a different
          browser storage location. Export first, open the new copy, then
          restore here. Clearing browser data removes local progress.
        </p>
      </section>
    </>
  );
}
function Sources() {
  return (
    <>
      <PageTitle
        title="Why these resources, and what they cover"
        description="The course uses original concept notes, selected creator lessons, focused readings and direct LeetCode practice. Sources supplement the sequence rather than dictate it."
      />
      <section className="dsa-section">
        <h2>The learning resources</h2>
        <dl className="dsa-source-list">
          <div>
            <dt>Concept explanations</dt>
            <dd>
              Read the authored pattern lesson first: recognition, invariant,
              trace, complexity and pitfalls. It is designed to connect your
              earlier C++ course with new DSA ideas.
            </dd>
          </div>
          <div>
            <dt>Video selection</dt>
            <dd>
              mycodeschool for memory and linked structures; selected take U
              forward lessons for patterns and DP; Abdul Bari for heaps.
              NeetCode’s product-except-self lesson is a worked comparison after
              your attempt. These are selected lessons, not a request to finish
              each playlist. If Apna College helps you understand a specific
              gap, use that one lecture as an alternative.
            </dd>
          </div>
          <div>
            <dt>Reading</dt>
            <dd>
              <Link url="https://www.learncpp.com/">LearnCpp</Link> for
              language/lifetime questions;{" "}
              <Link url="https://www.programiz.com/dsa">Programiz</Link> for
              accessible structure explanations;{" "}
              <Link url="https://cp-algorithms.com/">CP-Algorithms</Link> for
              more formal algorithms and proofs. Selected GeeksforGeeks articles
              fill specific prefix/trie gaps. Some sources use another language:
              translate the reasoning to C++.
            </dd>
          </div>
          <div>
            <dt>Practice</dt>
            <dd>
              Canonical LeetCode problem links, chosen by pattern and approach.
              Public title/link metadata was cross-checked against{" "}
              <Link url="https://github.com/neetcode-gh/leetcode">
                NeetCode’s public index
              </Link>
              , with additional canonical entries. Full statements, editorials
              and solutions are not copied.
            </dd>
          </div>
        </dl>
      </section>
      <section className="dsa-section">
        <h2>Your CS101 handouts</h2>
        <p>
          The bundled handouts are by Ashutosh Gupta, IIT Bombay, based on
          material by Abhiram Ranade and Manoj Prabhakaran. Originals are
          preserved byte-for-byte. The handouts identify{" "}
          <Link url="https://creativecommons.org/licenses/by-nc-sa/4.0/">
            CC BY-NC-SA 4.0
          </Link>
          ; the application license does not replace their
          noncommercial/share-alike terms. Each assigned page range uses PDF
          page numbers, which may differ from printed slide labels.
        </p>
        <p>
          They support C++, arrays, search/sort, recursion, pointers, dynamic
          allocation, references, objects and standard containers. A recursive
          drawing of a tree is not a full binary-tree algorithms lesson, and
          heap memory is not a priority queue. Later DSA patterns use new
          sources explicitly.
        </p>
      </section>
      <section className="dsa-section">
        <h2>What happens to the original resource list?</h2>
        <ul>
          <li>
            <Link url="https://takeuforward.org/prep-hub/strivers-a2z-dsa-sheet">
              Striver A2Z
            </Link>
            : useful catalogue and selected lessons; not the daily unit of work.
          </li>
          <li>
            <Link url="https://cses.fi/problemset/">CSES</Link> and{" "}
            <Link url="https://codeforces.com/">Codeforces</Link>: optional
            transfer and contest practice after the core patterns become usable.
          </li>
          <li>
            <Link url="https://github.com/sakshamrathi21/SOC-Conquering_Competitive_Programming">
              SOC competitive-programming repo
            </Link>
            : an additional theory/contest route, broader than your first
            interview-focused pass. Its linked books are not redistributed in
            this repository.
          </li>
          <li>
            The long Medium lists and 300/500-problem sheets are optional
            indexes. Choose problems to repair a demonstrated gap, not to reach
            a counter.
          </li>
        </ul>
      </section>
      <section className="dsa-section">
        <h2>Coverage and limits</h2>
        <p>
          The core includes arrays/strings, hashing, two pointers,
          prefix/suffix, sorting/search, recursion, linked lists, stacks/queues,
          sliding windows, Kadane, monotonic stacks, intervals, matrices,
          trees/BSTs, heaps, backtracking, graphs, topological order, DSU,
          weighted paths/MST, greedy, major DP families, tries, bits and LRU
          design.
        </p>
        <p>
          The extension branch introduces range structures, harder
          windows/stacks, string prefix functions, sieves and fast
          exponentiation. It is not a full competitive-programming syllabus.
          Advanced graph theory, every DP subtype, geometry, systems design,
          SQL, aptitude and full OOP interview preparation are outside this
          course.
        </p>
        <p>
          Readiness means you can model an unseen question, derive and code a
          correct approach, justify improvements, test edge cases and explain
          costs. Finishing a playlist or this problem set alone cannot establish
          that.
        </p>
      </section>
      <section className="dsa-section">
        <h2>Source verification</h2>
        <p>
          Compiled {course.sourceDate}. Video identifiers and creator titles
          were checked against official YouTube metadata; chapter ranges follow
          the creator’s published course chapters. Source alignment is based on
          handout text/page inspection and published titles/descriptions. Full
          video transcripts and every external player were not audited. Links
          can change, and embeds can be restricted; the external source link
          remains available.
        </p>
        <p>
          All progress is self-reported and stored locally. External sites
          receive your visit when you open a link; YouTube loads only when you
          select “Load video here”. There is no API key or AI service required.
        </p>
      </section>
    </>
  );
}
