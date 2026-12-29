import { knownBirds } from "../src/known.ts";
import { normalize } from "../src/reduce.ts";
import { parseArrow, toArrow } from "../src/syntax.ts";
import { app, key } from "../src/term.ts";
import type { Term } from "../src/term.ts";
const names = new Map<string, string>();
for (const k of knownBirds) {
  const n = k.normal ?? k.term;
  if (!names.has(key(n))) names.set(key(n), k.symbol);
}
const show = (t: Term | undefined) => (t === undefined ? "∞?" : (names.get(key(t)) ?? toArrow(t)));
const nf = (t: Term) => normalize({ steps: 2000, nodes: 300 })(t);
const p = parseArrow;
const args: [string, Term][] = [
  ["I", p("a => a")],
  ["K", p("a => b => a")],
  ["Ki", p("a => b => b")],
  ["M", p("a => a(a)")],
  ["T", p("a => b => b(a)")],
  ["B", p("a => b => c => a(b(c))")],
  ["C", p("a => b => c => a(c)(b)")],
  ["W", p("a => b => a(b)(b)")],
];
for (const js of [
  "a => a(a)(a)",
  "a => a(a(a))",
  "a => b => b(b)(a)",
  "a => b => b(a)(b)",
  "a => b => a(b)(a)",
  "a => b => b(b(a))",
  "a => b => b(a(a))",
  "a => b => a(b(a))",
  "a => b => a(a(b))",
]) {
  const x = p(js);
  const xx = nf(app(x)(x));
  console.log(
    `\n${js}\n  X X = ${show(xx)} | X X X = ${show(xx && nf(app(xx)(x)))} | X (X X) = ${show(xx && nf(app(x)(xx)))}`,
  );
  console.log("  " + args.map(([n, a]) => `X ${n} = ${show(nf(app(x)(a)))}`).join(" | "));
  console.log("  " + args.map(([n, a]) => `${n} X = ${show(nf(app(a)(x)))}`).join(" | "));
}
