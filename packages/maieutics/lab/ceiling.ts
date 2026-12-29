import { label } from "../src/bases.ts";
import { closure, expression } from "../src/derive.ts";
import { gridUpTo } from "../src/grid.ts";
import { parseArrow } from "../src/syntax.ts";
import { key } from "../src/term.ts";

const budget = { steps: 300, nodes: 60 };
const grid = gridUpTo(10);
const of = (js: string) => grid.get(key(parseArrow(js)));
const S = key(parseArrow("a => b => c => a(c)(b(c))"));
const base = [
  "a => b => c => a(b(c))",
  "a => b => c => a(c)(b)",
  "a => b => a",
  "a => b => a(b)(b)",
]
  .map((js) => of(js))
  .flatMap((b) => (b === undefined ? [] : [{ name: label(b), term: b.term }]));
const t = performance.now();
const c = closure({ base, budget, maxCost: 8, maxEntries: 200000, until: [S] });
console.log(
  base.map((b) => b.name).join(" "),
  c.table.size,
  Math.round(performance.now() - t),
  "ms",
);
console.log("S =", c.get(S) ? expression(c.get)(S) : "not found");
