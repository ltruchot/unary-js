import { closure, expression } from "../src/derive.ts";
import { knownBirds } from "../src/known.ts";
import { parseArrow } from "../src/syntax.ts";
import { key } from "../src/term.ts";
const budget = { steps: 300, nodes: 80 };
const named = knownBirds
  .filter((b) => b.proper && b.normal !== undefined)
  .map((b) => ({ name: b.symbol, term: b.term }));
const classic = ["I", "K", "M", "T", "W", "B", "C", "S"].map((s) =>
  named.find((n) => n.name === s)!,
);
for (const js of [
  "a => b => c => d => a(c)(b(d))",
  "a => b => c => d => e => a(b(e))(c)(d)",
  "a => b => c => d => a(b(d)(c))",
  "a => b => c => d => e => a(b(e))(c(e))(d)",
]) {
  const k = key(parseArrow(js));
  const a = closure({ base: named, budget, maxCost: 3, maxEntries: 400000, until: [k] });
  const c = closure({ base: classic, budget, maxCost: 7, maxEntries: 400000, until: [k] });
  console.log(
    js,
    "| named:",
    a.get(k) ? expression(a.get)(k) : "> 3",
    "| classic:",
    c.get(k) ? expression(c.get)(k) : "> 7",
  );
}
