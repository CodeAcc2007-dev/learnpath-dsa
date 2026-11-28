import { STATUS } from "./types.ts";
import type { Attempt, Progress, Status } from "./types.ts";

export const STORAGE_KEY = "learnpath:dsa:v1";
export const FILE_LIMIT = 5_000_000;
export interface Rules {
  id: string;
  keys: Set<string>;
  moduleIds: Set<string>;
  sessionIds: Set<string>;
}
export function emptyProgress(id: string): Progress {
  return {
    version: 1,
    curriculumId: id,
    kind: "backup",
    exportedAt: new Date().toISOString(),
    attempts: {},
    studied: {},
    sessions: {},
  };
}
function object(x: unknown): x is Record<string, unknown> {
  return typeof x === "object" && x !== null && !Array.isArray(x);
}
function timestamp(x: unknown): x is string {
  return (
    typeof x === "string" && x.length < 40 && Number.isFinite(Date.parse(x))
  );
}
export function validSubmission(url: string) {
  if (!url) return true;
  try {
    const u = new URL(url);
    return (
      u.protocol === "https:" &&
      ["leetcode.com", "www.leetcode.com"].includes(u.hostname) &&
      u.pathname.startsWith("/submissions/") &&
      !u.username &&
      !u.password
    );
  } catch {
    return false;
  }
}
export function parseProgress(
  text: string,
  rules: Rules,
  expected: "backup" | "peer",
): Progress {
  if (new TextEncoder().encode(text).length > FILE_LIMIT)
    throw new Error("Choose a progress file smaller than 5 MB.");
  let x: unknown;
  try {
    x = JSON.parse(text);
  } catch {
    throw new Error(
      "This file is not valid JSON. Your progress has not changed.",
    );
  }
  if (
    !object(x) ||
    x.version !== 1 ||
    x.curriculumId !== rules.id ||
    x.kind !== expected ||
    !timestamp(x.exportedAt)
  )
    throw new Error(
      `Choose a ${expected === "peer" ? "friend snapshot" : "backup"} exported by this curriculum version.`,
    );
  if (!object(x.attempts) || !object(x.studied) || !object(x.sessions))
    throw new Error(
      "The progress file is incomplete. Your progress has not changed.",
    );
  const result = emptyProgress(rules.id);
  result.kind = expected;
  result.exportedAt = x.exportedAt;
  for (const [key, a] of Object.entries(x.attempts)) {
    if (
      !rules.keys.has(key) ||
      !object(a) ||
      typeof a.status !== "string" ||
      !Object.hasOwn(STATUS, a.status) ||
      !timestamp(a.updatedAt)
    )
      throw new Error("The file contains an unknown problem, status or date.");
    if (
      typeof a.notes !== "string" ||
      a.notes.length > 8000 ||
      typeof a.submission !== "string" ||
      a.submission.length > 500 ||
      !validSubmission(a.submission) ||
      (a.reviewAt !== null && !timestamp(a.reviewAt))
    )
      throw new Error(
        "The file contains an invalid attempt or submission link.",
      );
    result.attempts[key] = {
      status: a.status as Status,
      notes: expected === "peer" ? "" : a.notes,
      submission: expected === "peer" ? "" : a.submission,
      updatedAt: a.updatedAt,
      reviewAt: a.reviewAt,
    };
  }
  for (const [key, value] of Object.entries(x.studied)) {
    if (!rules.moduleIds.has(key) || typeof value !== "boolean")
      throw new Error("The file contains an unknown lesson.");
    result.studied[key] = value;
  }
  for (const [key, value] of Object.entries(x.sessions)) {
    if (!rules.sessionIds.has(key) || typeof value !== "boolean")
      throw new Error("The file contains an unknown session.");
    result.sessions[key] = value;
  }
  return result;
}
export function setAttempt(
  progress: Progress,
  key: string,
  patch: Partial<Attempt>,
  now = new Date(),
): Progress {
  const prior = progress.attempts[key] || {
    status: "not_started",
    notes: "",
    submission: "",
    updatedAt: now.toISOString(),
    reviewAt: null,
  };
  const next = { ...prior, ...patch, updatedAt: now.toISOString() };
  // An explicit result is a new attempt, even when it matches the previous result.
  // Editing notes or a submission link must not postpone retrieval.
  if (patch.status)
    next.reviewAt =
      patch.status === "not_started"
        ? null
        : new Date(
            now.getTime() + (patch.status === "independent" ? 7 : 2) * 86400000,
          ).toISOString();
  return { ...progress, attempts: { ...progress.attempts, [key]: next } };
}
export function exportProgress(
  progress: Progress,
  kind: "backup" | "peer",
): Progress {
  return {
    ...progress,
    kind,
    exportedAt: new Date().toISOString(),
    attempts: Object.fromEntries(
      Object.entries(progress.attempts).map(([k, a]) => [
        k,
        {
          ...a,
          notes: kind === "peer" ? "" : a.notes,
          submission: kind === "peer" ? "" : a.submission,
        },
      ]),
    ),
  };
}
export function mergeProgress(current: Progress, incoming: Progress): Progress {
  if (
    incoming.kind !== "backup" ||
    incoming.curriculumId !== current.curriculumId
  )
    throw new Error("Only a matching personal backup can be restored.");
  const attempts = { ...current.attempts };
  for (const [key, a] of Object.entries(incoming.attempts))
    if (
      !attempts[key] ||
      Date.parse(a.updatedAt) > Date.parse(attempts[key].updatedAt)
    )
      attempts[key] = a;
  // Preserve completed lessons/sessions from either backup; false never erases current work.
  const union = (a: Record<string, boolean>, b: Record<string, boolean>) =>
    Object.fromEntries(
      [...new Set([...Object.keys(a), ...Object.keys(b)])].map((k) => [
        k,
        Boolean(a[k] || b[k]),
      ]),
    );
  return {
    ...current,
    attempts,
    studied: union(current.studied, incoming.studied),
    sessions: union(current.sessions, incoming.sessions),
  };
}
export function independentIds(progress: Progress): Set<number> {
  return new Set(
    Object.entries(progress.attempts)
      .filter(([, a]) => a.status === "independent")
      .map(([k]) => Number(k.split(":")[1])),
  );
}
export function isDue(a: Attempt, now = Date.now()) {
  return (
    a.status !== "not_started" &&
    (a.status === "revisit" ||
      Boolean(a.reviewAt && Date.parse(a.reviewAt) <= now))
  );
}
