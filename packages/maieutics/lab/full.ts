import { label } from "../src/bases.ts";
import { closure, expression } from "../src/derive.ts";
import { gridUpTo } from "../src/grid.ts";
import { findPrimes } from "../src/primes.ts";
import { parseArrow } from "../src/syntax.ts";
import { key } from "../src/term.ts";

const budget = { steps: 300, nodes: 60 };
const through = Number(process.argv[2] ?? 11);
const grid = gridUpTo(through);
const primes = findPrimes({ through, budget });
const t = performance.now();
const c = closure({
  base: primes.primes.flatMap((p) => {
    const b = grid.birds[p.id];
    return b ? [{ name: label(b), term: b.term }] : [];
  }),
  budget,
  maxCost: 1000,
  maxEntries: Infinity,
  keep: (term) => grid.get(key(term)) !== undefined,
});
console.log(
  through,
  grid.birds.length,
  "birds;",
  c.table.size,
  "reached; saturated",
  c.saturated,
  Math.round(performance.now() - t),
  "ms",
);
for (let s = 9; s <= through; s += 1) {
  const all = grid.birds.filter((b) => b.size === s);
  console.log(" size", s, all.length, "reached", all.filter((b) => c.get(b.key)).length);
}
for (const js of [
  "a => b => c => a(c)(b(c))",
  "a => b => c => a(b(c))(c)",
  "a => b => c => a(b)(c)(b)",
  "a => b => c => b(c)(a(c))",
]) {
  const k = key(parseArrow(js));
  console.log(js, "=", c.get(k) ? expression(c.get)(k) : "not reached");
}
const costs = new Map<number, number>();
for (const d of c.table.values()) costs.set(d.cost, (costs.get(d.cost) ?? 0) + 1);
console.log([...costs.entries()].map(([k, v]) => `${k}:${v}`).join(" "));
