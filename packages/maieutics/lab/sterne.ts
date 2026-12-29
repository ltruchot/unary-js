import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { classify } from "../src/classify.ts";
import { closure, expression } from "../src/derive.ts";
import { readSource } from "../src/hidden.ts";
import { knownBirds, nameOf } from "../src/known.ts";
import { etaReduce } from "../src/reduce.ts";
import { parseArrow, toArrow } from "../src/syntax.ts";
import { app, key, lam, peel, size, variable } from "../src/term.ts";
import type { Term } from "../src/term.ts";
const js = "a => b => c => d => e => a(b(e))(c)(d)(e)";
const bird = parseArrow(js);
const { params, body } = peel(bird);
const perms = (xs: number[]): number[][] =>
  xs.length <= 1
    ? [xs]
    : xs.flatMap((x, i) => perms([...xs.slice(0, i), ...xs.slice(i + 1)]).map((p) => [x, ...p]));
const rename =
  (perm: number[]) =>
  (t: Term): Term =>
    t.tag === "var"
      ? variable(params - 1 - perm[params - 1 - t.index])
      : t.tag === "app"
        ? app(rename(perm)(t.fn))(rename(perm)(t.arg))
        : t;
const wrap = (b: Term) => {
  let t = b;
  for (let i = 0; i < params; i += 1) t = lam(t);
  return t;
};
const hits = new Set<string>();
for (const p of perms([0, 1, 2, 3, 4])) {
  const n = nameOf(etaReduce(wrap(rename(p)(body))));
  if (n) hits.add(n);
}
console.log(
  "1. a named bird in another order of its parameters:",
  hits.size > 0 ? [...hits].join(", ") : "none of the 120 orders",
);
const c = classify(bird);
console.log(
  `   ${c.params} parameters, ${c.leaves} leaves, size ${size(bird)}, effects ${c.signature}, uses ${c.uses.join(" ")}`,
);
const named = knownBirds
  .filter((b) => b.proper && b.normal !== undefined)
  .map((b) => ({ name: b.symbol, term: b.term }));
const budget = { steps: 400, nodes: 200 };
const k = key(bird);
const a = closure({ base: named, budget, maxCost: 3, maxEntries: 2000000, until: [k] });
console.log(
  "2. written with named birds:",
  a.get(k) ? expression(a.get)(k) : "more than 3 named birds",
);
const classic = closure({
  base: ["I", "K", "M", "T", "W", "B", "C", "S"].map((s) => named.find((n) => n.name === s)!),
  budget,
  maxCost: 7,
  maxEntries: 600000,
  until: [k],
});
console.log(
  "   written with I K M T W B C S:",
  classic.get(k) ? `${classic.get(k)!.cost}: ${expression(classic.get)(k)}` : "more than 7",
);
const files = (d: string): string[] =>
  readdirSync(d)
    .sort()
    .flatMap((f) => {
      const p = join(d, f);
      return statSync(p).isDirectory()
        ? files(p)
        : p.endsWith(".ts") && !p.endsWith(".test.ts")
          ? [p]
          : [];
    });
// the pattern: names in order of first appearance → a(b(c))(d)(e)(c)
const pattern = key(etaReduce(parseArrow("a => b => c => d => e => a(b(c))(d)(e)(c)")));
let inside = 0,
  whole = 0;
const where: string[] = [];
for (const f of ["../lib/src", "../unary-hackerrank/src"].flatMap(files))
  for (const h of readSource(readFileSync(f, "utf8")).found) {
    if (key(h.bird) === k) whole += 1;
    for (const p of h.patterns)
      if (key(p) === pattern) {
        inside += 1;
        where.push(`${f.split("/").pop()} ${h.name}: ${h.code.slice(0, 80)}`);
      }
  }
console.log(
  `3. in the code: ${whole} functions have this shape, ${inside} calls have this pattern`,
);
for (const w of where) console.log("   ", w);
