import { label } from "../src/bases.ts";
import { closure, expression } from "../src/derive.ts";
import { gridUpTo } from "../src/grid.ts";

const budget = { steps: 300, nodes: 60 };
const max = Number(process.argv[2] ?? 9);
const grid = gridUpTo(max);
for (let n = 3; n <= max; n += 1) {
  const base = grid.birds.filter((b) => b.size < n).map((b) => ({ name: label(b), term: b.term }));
  const targets = grid.birds.filter((b) => b.size === n);
  const t = performance.now();
  const c = closure({
    base,
    budget,
    maxCost: Number(process.argv[3] ?? 5),
    maxEntries: Number(process.argv[4] ?? 300000),
    until: targets.map((b) => b.key),
  });
  const missing = targets.filter((b) => c.get(b.key) === undefined);
  console.log(
    `size ${n}: ${targets.length} birds, base ${base.length}, not found ${missing.length}, entries ${c.table.size}, truncated ${c.truncated}, ${Math.round(performance.now() - t)} ms`,
  );
  console.log("   not found:", missing.map((b) => label(b)).join(" "));
  for (const b of targets.filter((x) => c.get(x.key) !== undefined).slice(0, 4))
    console.log("   e.g.", label(b), "=", expression(c.get)(b.key));
}
