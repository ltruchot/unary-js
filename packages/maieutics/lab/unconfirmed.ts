import { readFileSync } from "node:fs";
import { closure, termOf } from "../src/derive.ts";
import { gridUpTo } from "../src/grid.ts";
import { normalize } from "../src/reduce.ts";
import { parseArrow } from "../src/syntax.ts";
import { key, size } from "../src/term.ts";

const budget = { steps: 300, nodes: 60 };
const grid = gridUpTo(11);
const S = "LLL((2 0) (1 0))";
const K = "LL1";
const bases = JSON.parse(readFileSync("results/bases.json", "utf8")).minimal.bases;
const open = bases.filter((b: { verdicts: string[] }) => b.verdicts.includes("unfinished"));
const tally: Record<string, number> = {};
let largest = 0;
const t = performance.now();
for (const b of open) {
  const base = b.definitions.map((js: string, i: number) => ({
    name: b.birds[i],
    term: parseArrow(js),
  }));
  const c = closure({
    base,
    budget,
    maxCost: 1000,
    maxEntries: Infinity,
    until: [S, K],
    keep: (x) => grid.get(key(x)) !== undefined,
  });
  for (const k of [S, K]) {
    const term = termOf(c.get)(k);
    largest = Math.max(largest, size(term));
    const whole = normalize({ steps: 2_000_000, nodes: 200_000 })(term);
    const v = whole === undefined ? "budget" : key(whole) === k ? "confirmed" : "REFUTED";
    tally[v] = (tally[v] ?? 0) + 1;
    console.log(
      b.birds.join(" + "),
      k === S ? "S" : "K",
      v,
      size(term),
      "nodes",
      Math.round((performance.now() - t) / 1000),
      "s",
    );
  }
}
console.log(
  open.length,
  "bases;",
  JSON.stringify(tally),
  "largest expression",
  largest,
  "nodes;",
  Math.round((performance.now() - t) / 1000),
  "s",
);
