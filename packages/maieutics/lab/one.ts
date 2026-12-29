import { closure, expression } from "../src/derive.ts";
import { isAffineBasis, rulesOf } from "../src/exact.ts";
import { parseArrow } from "../src/syntax.ts";
import { key } from "../src/term.ts";

const budget = { steps: 2000, nodes: 300 };
const k = (js: string) => key(parseArrow(js));
const targets = {
  I: k("a => a"),
  K: k("a => b => a"),
  B: k("a => b => c => a(b(c))"),
  C: k("a => b => c => a(c)(b)"),
  T: k("a => b => b(a)"),
};
const base = [
  ["Ki", "a => b => b"],
  ["X", process.argv[2] ?? "a => b => c => d => c(b(d)(a))"],
].map(([name, js]) => ({ name: name, term: parseArrow(js) }));
console.log(
  "exact:",
  isAffineBasis(base.map((b) => b.term)),
  base
    .map((b) =>
      rulesOf(b.term)
        .map((r) => `${r.left ?? "⊗"}⇐${"0".repeat(r.zeros)}1`)
        .join(" ; "),
    )
    .join("  |  "),
);
const t = performance.now();
const c = closure({
  base,
  budget,
  maxCost: Number(process.argv[3] ?? 9),
  maxEntries: 250000,
  until: Object.values(targets),
});
console.log(c.table.size, "entries", Math.round(performance.now() - t), "ms");
for (const [name, kk] of Object.entries(targets))
  console.log(name, c.get(kk) ? expression(c.get)(kk) : "not found");
