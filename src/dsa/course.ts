import data from "./catalog.json";
import type { Catalog } from "./types.ts";
export const course = data as Catalog;
export const modulesById = new Map(course.modules.map((m) => [m.id, m]));
export const problemsById = new Map(course.problems.map((p) => [p.id, p]));
export const coreIds = new Set(course.modules.flatMap((m) => m.core));
export const practiceKeys = new Set(
  course.modules.flatMap((m) =>
    m.practice.map((p) => `${m.id}:${p.problemId}`),
  ),
);
export function slideUrl(file: string, page: number) {
  return `${import.meta.env.BASE_URL}slides/${encodeURIComponent(file)}#page=${page}`;
}
