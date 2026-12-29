import { label } from "../src/bases.ts";
import { closure, expression } from "../src/derive.ts";
import { gridUpTo } from "../src/grid.ts";
import type { Bird } from "../src/grid.ts";
import { parseArrow } from "../src/syntax.ts";
import { key } from "../src/term.ts";

const budget = { steps: 300, nodes: 60 };
const through = Number(process.argv[2] ?? 11);
const maxCost = Number(process.argv[3] ?? 8);
const grid = gridUpTo(through);
const keep = (term: Parameters<typeof key>[0]) => grid.get(key(term)) !== undefined;
const S = key(parseArrow("a => b => c => a(c)(b(c))"));
const K = key(parseArrow("a => b => a"));
const gen = (b: Bird) => ({ name: label(b), term: b.term });
const primes: Bird[] = grid.birds.filter((b) => b.size === 2);
const core = () => {
  const t = performance.now();
  const c = closure({
    base: primes.map(gen),
    budget,
    maxCost,
    maxEntries: 1e9,
    until: [S, K],
    keep,
  });
  const s = c.get(S) ? expression(c.get)(S) : "not found";
  console.log(
    `  ${primes.length} primes: S ${s}; K ${c.get(K) ? "yes" : "no"}; ${c.table.size} entries, ${Math.round(performance.now() - t)} ms`,
  );
  return c.get(S) !== undefined && c.get(K) !== undefined;
};
for (let n = 3; n <= 9; n += 1) {
  if (core()) break;
  const targets = grid.birds.filter((b) => b.size === n);
  const t = performance.now();
  const c = closure({
    base: grid.birds.filter((b) => b.size < n).map(gen),
    budget,
    maxCost,
    maxEntries: 1e9,
    until: targets.map((b) => b.key),
    keep,
  });
  const missing = targets.filter((b) => c.get(b.key) === undefined);
  primes.push(...missing);
  console.log(
    `size ${n}: ${targets.length} birds, ${missing.length} not found (${c.table.size} entries, ${Math.round(performance.now() - t)} ms): ${missing.map(label).join(" ")}`,
  );
}
