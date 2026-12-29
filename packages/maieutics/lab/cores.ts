import { label } from "../src/bases.ts";
import { closure, expression } from "../src/derive.ts";
import { gridUpTo } from "../src/grid.ts";
import type { Bird } from "../src/grid.ts";
import { findPrimes } from "../src/primes.ts";
import { key } from "../src/term.ts";

const budget = { steps: 300, nodes: 60 };
const through = Number(process.argv[2] ?? 11);
const maxK = Number(process.argv[3] ?? 3);
const grid = gridUpTo(through);
const S = "LLL((2 0) (1 0))";
const K = "LL1";
const primes = findPrimes({ through, budget }).primes.flatMap((p) => grid.birds[p.id] ?? []);
const keep = (term: Parameters<typeof key>[0]) => grid.get(key(term)) !== undefined;
const found: Bird[][] = [];
const test = (set: Bird[]) => {
  if (found.some((f) => f.every((x) => set.includes(x)))) return;
  const c = closure({
    base: set.map((x) => ({ name: label(x), term: x.term })),
    budget,
    maxCost: 1000,
    maxEntries: Infinity,
    until: [S, K],
    keep,
  });
  if (c.get(S) && c.get(K)) {
    found.push(set);
    console.log(
      `BASIS ${set.map(label).join(" + ")}:  S = ${expression(c.get)(S)};  K = ${expression(c.get)(K)}`,
    );
  }
};
const choose = (start: number, set: Bird[], k: number) => {
  if (set.length === k) {  test(set);; return; }
  for (let i = start; i < primes.length; i += 1) choose(i + 1, [...set, primes[i]], k);
};
for (let k = 1; k <= maxK; k += 1) {
  const t = performance.now();
  const before = found.length;
  choose(0, [], k);
  console.log(
    `== sets of ${k}: ${found.length - before} minimal bases, ${Math.round((performance.now() - t) / 1000)} s`,
  );
}
