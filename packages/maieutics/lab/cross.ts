import { classify } from "../src/classify.ts";
import { closure } from "../src/derive.ts";
import { bodies, close, isEtaReducible } from "../src/enumerate.ts";
import { isAffineBasis, isLinearBasis } from "../src/exact.ts";
import { gridUpTo } from "../src/grid.ts";
import { parseArrow, toArrow } from "../src/syntax.ts";
import { key } from "../src/term.ts";
import type { Term } from "../src/term.ts";

const budget = { steps: 300, nodes: 60 };
const through = Number(process.argv[2] ?? 11);
const grid = gridUpTo(through);
const k = (js: string) => key(parseArrow(js));
const I = k("a => a"),
  B = k("a => b => c => a(b(c))"),
  C = k("a => b => c => a(c)(b)"),
  K = k("a => b => a");
const pool = (affine: boolean) => {
  const out: Term[] = [];
  for (let p = 1; p <= 4; p += 1)
    for (let l = 1; l <= p; l += 1)
      for (const body of bodies({ params: p, leaves: l })) {
        if (isEtaReducible(body)) continue;
        const term = close(p)(body);
        const uses = classify(term).uses;
        if (affine ? uses.every((u) => u <= 1) : uses.every((u) => u === 1)) out.push(term);
      }
  return out;
};
const rebuilds = (set: Term[], targets: string[]) => {
  const c = closure({
    base: set.map((t, i) => ({ name: `x${i}`, term: t })),
    budget,
    maxCost: 1000,
    maxEntries: Infinity,
    until: targets,
    keep: (t) => grid.get(key(t)) !== undefined,
  });
  return targets.every((t) => c.get(t) !== undefined);
};
for (const [name, birds, test, targets] of [
  ["linear", pool(false), isLinearBasis, [I, B, C]],
  ["affine", pool(true), isAffineBasis, [B, C, K]],
] as const) {
  const t = performance.now();
  let both = 0,
    exact = 0,
    onlySearch = 0,
    onlyExact: string[] = [];
  for (let i = 0; i < birds.length; i += 1)
    for (let j = i + 1; j < birds.length; j += 1) {
      const set = [birds[i], birds[j]];
      const e = test(set);
      const s = rebuilds(set, [...targets]);
      if (e) exact += 1;
      if (e && s) both += 1;
      if (!e && s) onlySearch += 1;
      if (e && !s) onlyExact.push(set.map(toArrow).join(" + "));
    }
  console.log(
    name,
    "pairs:",
    (birds.length * (birds.length - 1)) / 2,
    "exact bases",
    exact,
    "also found by the search",
    both,
    "found by the search only (eta)",
    onlySearch,
    Math.round((performance.now() - t) / 1000),
    "s",
  );
  console.log("  exact but not found by the search:", onlyExact.slice(0, 6));
}
