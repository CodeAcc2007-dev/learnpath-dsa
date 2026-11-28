export type Level = "Beginner" | "Intermediate" | "Advanced";
export interface Problem {
  id: number;
  title: string;
  url: string;
}
export interface Practice {
  problemId: number;
  tier: "core" | "reinforcement";
  focus: string;
  approach: string;
}
export interface Video {
  title: string;
  videoId: string;
  creator: string;
  start: number;
  end?: number;
  focus: string;
  role: string;
  evidence: string;
}
export interface Module {
  id: string;
  title: string;
  level: Level;
  prerequisites: string[];
  core: number[];
  extra: number[];
  concept: string;
  recogniseWhen: string;
  invariant: string;
  steps: string[];
  trace: { state: string; explanation: string }[];
  complexity: string;
  pitfalls: string[];
  selfCheck: string[];
  practiceFocus: string;
  practice: Practice[];
  optional: boolean;
  sourceAlignment: string;
  readings: { title: string; url: string; focus: string }[];
  videos: Video[];
  slides: {
    file: string;
    lecture: number;
    startPage: number;
    endPage: number;
    relationship: string;
  }[];
}
export interface Session {
  number: number;
  kind: string;
  moduleId: string;
  problemIds: number[];
  focus: string;
  minutes: number;
}
export interface Catalog {
  id: string;
  version: number;
  title: string;
  description: string;
  levels: Level[];
  modules: Module[];
  problems: Problem[];
  sessions: Session[];
  counts: {
    patterns: number;
    coreProblems: number;
    allProblems: number;
    sessions: number;
  };
  sourceDate: string;
}
export const STATUS = {
  not_started: "Not started",
  attempted: "Attempted",
  with_help: "Solved with help",
  independent: "Solved independently",
  revisit: "Needs revision",
} as const;
export type Status = keyof typeof STATUS;
export interface Attempt {
  status: Status;
  notes: string;
  submission: string;
  updatedAt: string;
  reviewAt: string | null;
}
export interface Progress {
  version: 1;
  curriculumId: string;
  kind: "backup" | "peer";
  exportedAt: string;
  attempts: Record<string, Attempt>;
  studied: Record<string, boolean>;
  sessions: Record<string, boolean>;
}
