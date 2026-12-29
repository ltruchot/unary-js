import { closure, expression } from "../src/derive.ts";
import { knownBirds } from "../src/known.ts";
import { parseArrow } from "../src/syntax.ts";
import { key } from "../src/term.ts";
const target = key(parseArrow("a => b => c => d => e => e(a)(b(c))(d)"));
const budget = { steps: 300, nodes: 80 };
const pick = (names: string[]) =>
  names.map((s) => ({ name: s, term: knownBirds.find((b) => b.symbol === s)!.term }));
for (const [label, base, maxCost] of [
  ["B C I", pick(["B", "C", "I"]), 12],
  ["B C T", pick(["B", "C", "T"]), 10],
  [
    "named birds",
    knownBirds
      .filter((b) => b.proper && b.normal !== undefined)
      .map((b) => ({ name: b.symbol, term: b.term })),
    4,
  ],
] as const) {
  const t0 = performance.now();
  const c = closure({ base: [...base], budget, maxCost, maxEntries: 600000, until: [target] });
  const d = c.get(target);
  console.log(
    `${label}: ${d ? `${d.cost} birds: ${expression(c.get)(target)}` : `not found (table ${c.table.size}, truncated ${c.truncated})`} ${Math.round(performance.now() - t0)} ms`,
  );
}
