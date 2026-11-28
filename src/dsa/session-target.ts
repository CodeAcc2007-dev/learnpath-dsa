/** Keep deliberate repeated problems attached to the approach taught in this session. */
export function sessionPracticeModule(
  currentId: string,
  problemId: number,
  modules: readonly {
    id: string;
    practice: readonly { problemId: number }[];
  }[],
): string {
  const owns = (m: (typeof modules)[number]) =>
    m.practice.some((p) => p.problemId === problemId);
  const current = modules.find((m) => m.id === currentId);
  const target = current && owns(current) ? current : modules.find(owns);
  if (!target)
    throw new Error(`No practice assignment for problem ${problemId}`);
  return target.id;
}
