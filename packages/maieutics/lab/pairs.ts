import { label } from "../src/bases.ts";
import { classify } from "../src/classify.ts";
import { closure, expression } from "../src/derive.ts";
import { gridUpTo } from "../src/grid.ts";
import { key } from "../src/term.ts";

const budget = { steps: 300, nodes: 60 };
const through = Number(process.argv[2] ?? 11);
const limit = Number(process.argv[3] ?? 40);
const grid = gridUpTo(through);
const S = "LLL((2 0) (1 0))";
const K = "LL1";
const small = grid.birds.filter((b) => b.size <= 8);
const profiles = small.map((b) => classify(b.term));
let done = 0;
const t0 = performance.now();
outer: for (let i = 0; i < small.length; i += 1) {
  for (let j = i + 1; j < small.length; j += 1) {
    const [a, b] = [small[i], small[j]];
    const [pa, pb] = [profiles[i], profiles[j]];
    if (!a || !b || !pa || !pb) continue;
    if (!((pa.drops || pb.drops) && (pa.repeats || pb.repeats) && (pa.groups || pb.groups)))
      continue;
    if ((i * 7 + j * 13) % 23 !== 0) continue;
    const t = performance.now();
    const c = closure({
      base: [a, b].map((x) => ({ name: label(x), term: x.term })),
      budget,
      maxCost: 1000,
      maxEntries: Infinity,
      until: [S, K],
      keep: (term) => grid.get(key(term)) !== undefined,
    });
    const ok = c.get(S) && c.get(K);
    console.log(
      `${label(a)} + ${label(b)}: ${c.table.size} entries, ${Math.round(performance.now() - t)} ms${ok ? " BASIS S = " + expression(c.get)(S) : ""}`,
    );
    done += 1;
    if (done >= limit) break outer;
  }
}
console.log("total", Math.round(performance.now() - t0), "ms for", done);
