import { symbolsOf } from "../src/known.ts";
import { etaReduce } from "../src/reduce.ts";
import { parseArrow, toArrow } from "../src/syntax.ts";
import { size } from "../src/term.ts";
for (const [what, js] of [
  ["successor", "n => f => x => f(n(f)(x))"],
  ["addition", "m => n => f => x => m(f)(n(f)(x))"],
  ["multiplication", "m => n => f => m(n(f))"],
  ["power", "m => n => n(m)"],
  ["pair", "a => b => f => f(a)(b)"],
  ["list cons (fold)", "h => t => c => n => c(h)(t(c)(n))"],
  ["list cons (match)", "h => t => c => n => c(h)(t)"],
  ["true", "a => b => a"],
  ["false / zero / nil", "a => b => b"],
  ["if", "c => t => e => c(t)(e)"],
  ["fork of three", "f => g => h => k => x => f(g(x))(h(x))(k(x))"],
  ["is zero", "n => t => e => n(x => e)(t)"],
] as const) {
  const t = etaReduce(parseArrow(js));
  console.log(
    what.padEnd(20),
    toArrow(t).padEnd(44),
    "size",
    String(size(t)).padStart(2),
    "|",
    symbolsOf(t).join(", ") || "no name",
  );
}
