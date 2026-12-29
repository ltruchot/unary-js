import { symbolsOf } from "../src/known.ts";
import { normalize } from "../src/reduce.ts";
import { parseArrow, toArrow } from "../src/syntax.ts";
import { app } from "../src/term.ts";
import type { Term } from "../src/term.ts";
const p = parseArrow;
const all = (f: Term, ...xs: Term[]) => xs.reduce((t, x) => app(t)(x), f);
const tern = p("a => b => c => d => e => a(b(e))(c(e))(d(e))");
const I = p("a => a"),
  T = p("a => b => a"),
  yes = p("x => y => z => y"),
  omega = p("x => (w => w(w))(w => w(w))");
// in the engine: the boolean T picks the first branch; the other branch is Ω, which never ends
const r = normalize({ steps: 5000, nodes: 500 })(all(tern, I, I, yes, omega, T));
console.log("engine, tern with Ω in the branch not taken:", r ? toArrow(r) : "no normal form");
const lazy = p("a => b => c => d => e => a(b(e))(c)(d)(e)");
console.log("lazy bird has a name:", symbolsOf(lazy).join(",") || "none");
