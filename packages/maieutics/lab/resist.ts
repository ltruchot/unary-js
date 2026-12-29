import { readFileSync } from "node:fs";
import { closure, expression } from "../src/derive.ts";
import { knownBirds } from "../src/known.ts";
import { parseArrow } from "../src/syntax.ts";
import { key, peel, size } from "../src/term.ts";
import type { Term } from "../src/term.ts";

const t = JSON.parse(readFileSync("results/table.json", "utf8"));
console.log("notPrime sample", JSON.stringify(t.atoms.notPrime[0]).slice(0, 200));
const atoms: { bird: string; js: string }[] = [...t.primes, ...t.atoms.notPrime];
const usesAll = (term: Term) => {
  const { params, body } = peel(term);
  const seen = new Set<number>();
  const go = (u: Term): void => {
    if (u.tag === "var") seen.add(u.index);
    else if (u.tag === "app") {
      go(u.fn);
      go(u.arg);
    }
  };
  go(body);
  return seen.size === params;
};
const names = new Set(knownBirds.map((k) => key(k.normal ?? k.term)));
const cand = atoms
  .map((a) => ({ ...a, term: parseArrow(a.js) }))
  .filter((a) => usesAll(a.term) && !names.has(key(a.term)));
console.log(`atoms ${atoms.length}, unnamed and using every parameter: ${cand.length}`);
const budget = { steps: 300, nodes: 80 };
const t0 = performance.now();
const aviary = closure({
  base: knownBirds
    .filter((b) => b.proper && b.normal !== undefined)
    .map((b) => ({ name: b.symbol, term: b.term })),
  budget,
  maxCost: 3,
  maxEntries: 400000,
});
console.log(
  "aviary",
  aviary.table.size,
  aviary.truncated,
  Math.round(performance.now() - t0),
  "ms",
);
const classic = closure({
  base: ["I", "K", "M", "T", "W", "B", "C", "S"].map((s) => ({
    name: s,
    term: knownBirds.find((b) => b.symbol === s)!.term,
  })),
  budget,
  maxCost: 6,
  maxEntries: 400000,
});
console.log(
  "classic",
  classic.table.size,
  classic.truncated,
  Math.round(performance.now() - t0),
  "ms",
);
for (const c of cand) {
  const k = key(c.term);
  const a = aviary.get(k),
    b = classic.get(k);
  console.log(
    `${String(size(c.term)).padStart(2)} ${c.js.padEnd(26)} aviary ${a ? `${a.cost}: ${expression(aviary.get)(k)}` : "> 3"} | classic ${b ? `${b.cost}: ${expression(classic.get)(k)}` : "> 6"}`,
  );
}
