import { classify } from "../src/classify.ts";
import { closure } from "../src/derive.ts";
import { gridUpTo } from "../src/grid.ts";
import { parseArrow, toArrow } from "../src/syntax.ts";
import { isProper, key, peel } from "../src/term.ts";
import type { Term } from "../src/term.ts";

const maxPos = (t: Term): number =>
  t.tag === "var" ? -t.index : t.tag === "app" ? Math.max(maxPos(t.fn), maxPos(t.arg)) : -99;
const hrm = (t: Term): boolean =>
  t.tag === "var" || (t.tag === "app" && hrm(t.fn) && hrm(t.arg) && maxPos(t.fn) <= maxPos(t.arg));
const counts = (t: Term, n: number): number[] => {
  const c = Array.from({ length: n }, () => 0);
  const go = (u: Term): void => {
    if (u.tag === "var") c[u.index] += 1;
    else if (u.tag === "app") {
      go(u.fn);
      go(u.arg);
    }
  };
  go(peel(t).body);
  return c;
};
const once = (t: Term) => counts(t, peel(t).params).every((c) => c === 1);
const atMost = (t: Term) => counts(t, peel(t).params).every((c) => c <= 1);
const atLeast = (t: Term) => counts(t, peel(t).params).every((c) => c >= 1);
const H = (t: Term) => hrm(peel(t).body);
const defs: Record<string, string> = {
  B: "a => b => c => a(b(c))",
  "B'": "a => b => c => b(a(c))",
  C: "a => b => c => a(c)(b)",
  I: "a => a",
  K: "a => b => a",
  W: "a => b => a(b)(b)",
  T: "a => b => b(a)",
};
const cases: [string, string[], (t: Term) => boolean][] = [
  ["BCI = once", ["B", "C", "I"], once],
  ["BCK = at most once", ["B", "C", "K"], atMost],
  ["BCIW = at least once", ["B", "C", "I", "W"], atLeast],
  ["BTI = once", ["B", "T", "I"], once],
  ["BB'I = once & HRM", ["B", "B'", "I"], (t) => once(t) && H(t)],
  ["BB'IW = at least once & HRM", ["B", "B'", "I", "W"], (t) => atLeast(t) && H(t)],
];
const size = Number(process.argv[2] ?? 8);
const maxCost = Number(process.argv[3] ?? 10);
const grid = gridUpTo(size);
for (const [name, base, predicate] of cases) {
  const t0 = performance.now();
  const c = closure({
    base: base.map((s) => ({ name: s, term: parseArrow(defs[s]) })),
    maxCost,
    maxEntries: 300000,
    budget: { steps: 300, nodes: 80 },
  });
  const proper = [...c.table.values()].filter((d) => isProper(d.term));
  const bad = proper.filter((d) => !predicate(d.term));
  const expected = grid.birds.filter((b) => predicate(b.term));
  const missing = expected.filter((b) => c.get(b.key) === undefined);
  console.log(
    `${name}: table ${c.table.size} (truncated ${c.truncated}, saturated ${c.saturated}), proper ${proper.length}, outside the class ${bad.length}, expected up to size ${size}: ${expected.length}, missing ${missing.length}, ${Math.round(performance.now() - t0)} ms`,
  );
  console.log(
    "   bad:",
    bad
      .slice(0, 3)
      .map((d) => toArrow(d.term))
      .join(" ; "),
    "| missing:",
    missing
      .slice(0, 3)
      .map((b) => toArrow(b.term))
      .join(" ; "),
  );
}
