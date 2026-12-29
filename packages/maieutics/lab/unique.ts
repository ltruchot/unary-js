import { readFileSync } from "node:fs";
import { closure, expression } from "../src/derive.ts";
import { readSource } from "../src/hidden.ts";
import { knownBirds, nameOf } from "../src/known.ts";
import { parseArrow, toArrow } from "../src/syntax.ts";
import { key, size } from "../src/term.ts";
const c = JSON.parse(readFileSync("results/corpus.json", "utf8"));
const named = knownBirds
  .filter((b) => b.proper && b.normal !== undefined)
  .map((b) => ({ name: b.symbol, term: b.term }));
const t0 = performance.now();
const aviary = closure({
  base: named,
  budget: { steps: 400, nodes: 200 },
  maxCost: 3,
  maxEntries: 2000000,
});
console.log(
  "named birds, up to 3:",
  aviary.table.size,
  "normal forms",
  aviary.truncated,
  Math.round(performance.now() - t0),
  "ms",
);
const rows = c.rows.filter((r: any) => !r.named);
const hist: Record<string, number> = {};
for (const r of rows) {
  const d = aviary.get(key(parseArrow(r.js)));
  const k = d ? String(d.cost) : "> 3";
  hist[k] = (hist[k] ?? 0) + 1;
  if (!d && r.size <= 20) console.log("  > 3:", r.size, r.js);
}
console.log("unnamed hidden birds by number of named birds needed:", JSON.stringify(hist));
const src = `const step = (p) => pair(second(p))(add(first(p))(second(p)));
const fib = (n) => first(n(step)(pair(zero)(one)));`;
for (const h of readSource(src).found) {
  const d = aviary.get(key(h.bird));
  console.log(
    h.name,
    "hides",
    toArrow(h.bird),
    "size",
    size(h.bird),
    "|",
    nameOf(h.bird) ?? (d ? expression(aviary.get)(key(h.bird)) : "> 3 named birds"),
  );
}
