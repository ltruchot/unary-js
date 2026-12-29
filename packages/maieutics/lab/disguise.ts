import { readFileSync } from "node:fs";
import { nameOf } from "../src/known.ts";
import { etaReduce } from "../src/reduce.ts";
import { parseArrow } from "../src/syntax.ts";
import { app, lam, peel, variable } from "../src/term.ts";
import type { Term } from "../src/term.ts";
const perms = (xs: number[]): number[][] =>
  xs.length <= 1
    ? [xs]
    : xs.flatMap((x, i) => perms([...xs.slice(0, i), ...xs.slice(i + 1)]).map((p) => [x, ...p]));
const rename =
  (n: number, perm: number[]) =>
  (t: Term): Term =>
    t.tag === "var"
      ? variable(n - 1 - perm[n - 1 - t.index])
      : t.tag === "app"
        ? app(rename(n, perm)(t.fn))(rename(n, perm)(t.arg))
        : t;
const wrap = (n: number, b: Term) => {
  let t = b;
  for (let i = 0; i < n; i += 1) t = lam(t);
  return t;
};
const c = JSON.parse(readFileSync("results/corpus.json", "utf8"));
let disguised = 0,
  fnDisguised = 0,
  fnPlain = 0,
  plain = 0;
for (const row of c.rows.filter((r: any) => !r.named)) {
  const { params, body } = peel(parseArrow(row.js));
  const hits = new Set<string>();
  if (params <= 8)
    for (const p of perms([...Array(params).keys()])) {
      const n = nameOf(etaReduce(wrap(params, rename(params, p)(body))));
      if (n) hits.add(n);
    }
  if (hits.size > 0) {
    disguised += 1;
    fnDisguised += row.count;
  } else {
    plain += 1;
    fnPlain += row.count;
  }
  if (row.count > 1 || (hits.size === 0 && row.size <= 16))
    console.log(
      `${row.count}  size ${row.size}  ${row.js}  →  ${hits.size > 0 ? [...hits].join(", ") + " reordered" : "no named bird, in any order"}`,
    );
}
console.log(
  `unnamed: ${disguised} are a named bird reordered (${fnDisguised} functions), ${plain} are not (${fnPlain} functions)`,
);
