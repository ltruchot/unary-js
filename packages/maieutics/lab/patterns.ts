import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { readSource } from "../src/hidden.ts";
import { knownBirds } from "../src/known.ts";
import { etaReduce } from "../src/reduce.ts";
import { app, lam, peel, variable } from "../src/term.ts";
import { parseArrow, toArrow } from "../src/syntax.ts";
import { key, size } from "../src/term.ts";
import type { Term } from "../src/term.ts";
// the pattern of a bird: its body with the parameters numbered in the order they first appear
const canon = (t: Term): Term | undefined => {
  const { params, body } = peel(t);
  const order: number[] = [];
  const scan = (u: Term): void => {
    if (u.tag === "var") {
      if (!order.includes(u.index)) order.push(u.index);
    } else if (u.tag === "app") {
      scan(u.fn);
      scan(u.arg);
    }
  };
  scan(body);
  if (order.length !== params) return undefined;
  const re = (u: Term): Term =>
    u.tag === "var"
      ? variable(params - 1 - order.indexOf(u.index))
      : u.tag === "app"
        ? app(re(u.fn))(re(u.arg))
        : u;
  let out = re(body);
  for (let i = 0; i < params; i += 1) out = lam(out);
  return etaReduce(out);
};
const patternNames = new Map<string, string[]>();
for (const k of knownBirds) {
  if (!k.proper || !k.normal) continue;
  const c = canon(k.normal);
  if (!c) continue;
  const kk = key(c);
  patternNames.set(kk, [...(patternNames.get(kk) ?? []), k.symbol]);
}
const nameOf = (t: Term): string | undefined => patternNames.get(key(t))?.join("/");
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
const count = new Map<string, { term: Term; n: number; fns: Set<string> }>();
let total = 0;
for (const f of process.argv.slice(2).flatMap(files))
  for (const h of readSource(readFileSync(f, "utf8")).found)
    for (const p of h.patterns) {
      total += 1;
      const k = key(p);
      const e = count.get(k) ?? { term: p, n: 0, fns: new Set<string>() };
      e.n += 1;
      e.fns.add(`${f}:${h.name}:${h.code.slice(0, 30)}`);
      count.set(k, e);
    }
const rows = [...count.values()].sort((a, b) => b.n - a.n || size(a.term) - size(b.term));
console.log(
  `${total} calls, ${rows.length} patterns, ${rows.filter((r) => nameOf(r.term)).length} named`,
);
console.log("\nthe named patterns:");
for (const r of rows.filter((r) => nameOf(r.term)))
  console.log(
    `${String(r.n).padStart(4)} calls in ${String(r.fns.size).padStart(3)} functions  ${nameOf(r.term)!.padEnd(22)} ${toArrow(r.term)}`,
  );
console.log("\nthe unnamed patterns seen in 2 functions or more:");
for (const r of rows.filter((r) => !nameOf(r.term) && r.fns.size >= 2)) {
  console.log(
    `${String(r.n).padStart(4)} calls in ${String(r.fns.size).padStart(3)} functions  size ${String(size(r.term)).padStart(2)}  ${toArrow(r.term)}`,
  );
  for (const f of [...r.fns].slice(0, 4)) console.log("        " + f.split("/").pop());
}
console.log("\nour candidates:");
for (const [what, js] of [
  ["cuckoo", "a => b => a(a(b))"],
  ["pigeon", "a => b => a(b)(a)"],
  ["lyrebird", "a => a(a)(a)"],
  ["a(a(a))", "a => a(a(a))"],
  ["warbler W", "a => b => a(b)(b)"],
  ["mockingbird M", "a => a(a)"],
  ["successor", "a => b => c => a(b(a)(c))"],
  ["starling shape", "a => b => c => a(b)(c(b))"],
] as const) {
  const e = count.get(key(parseArrow(js)));
  console.log(
    `  ${what.padEnd(16)} ${js.padEnd(28)} ${e ? `${e.n} calls in ${e.fns.size} functions` : "never"}`,
  );
}
