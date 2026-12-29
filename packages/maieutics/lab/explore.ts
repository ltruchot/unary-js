import { runRows, mergeMadeBy, OUTSIDE } from "../src/algebra.ts";
import { gridUpTo } from "../src/grid.ts";
import { classify } from "../src/classify.ts";
import { nameOf } from "../src/known.ts";
import { toLambda } from "../src/syntax.ts";
const S = Number(process.argv[2] ?? 10);
const g = gridUpTo(S);
const t = performance.now();
const r = runRows({
  kind: "rows",
  maxSize: S,
  from: 0,
  to: g.birds.length,
  budget: { steps: 200, nodes: 60 },
});
console.log(
  "birds",
  g.birds.length,
  "ms",
  Math.round(performance.now() - t),
  r.inGrid,
  r.outside,
  r.undecided,
);
const lab = (i: number) => {
  const b = g.birds[i];
  return `${nameOf(b.term) ?? ""}{${toLambda(b.term)}}`;
};
const bySize = new Map<number, [number, number]>();
const primes: number[] = [];
g.birds.forEach((b) => {
  const e = bySize.get(b.size) ?? [0, 0];
  e[0]++;
  if (r.madeByFn[b.id] === OUTSIDE) {
    e[1]++;
    primes.push(b.id);
  }
  bySize.set(b.size, e);
});
console.log("size: total primes", [...bySize].map(([s, [a, p]]) => `${s}: ${a} ${p}`).join(" | "));
console.log("primes:", primes.slice(0, 80).map(lab).join("  "));
const sigs = new Map<string, number>();
for (const p of primes) {
  const s = classify(g.birds[p].term);
  const k = `${s.params}p ${s.signature}`;
  sigs.set(k, (sigs.get(k) ?? 0) + 1);
}
console.log(
  [...sigs]
    .sort()
    .map(([k, v]) => `${k}:${v}`)
    .join("  "),
);
console.log(
  "idempotent:",
  g.birds
    .filter((b) => r.self[b.id] === b.id)
    .map((b) => lab(b.id))
    .slice(0, 30)
    .join("  "),
);
console.log(
  "orders:",
  [2, 3, 4, 5, 6]
    .map(
      (o) =>
        `${o}: ` +
        g.birds
          .filter((b) => r.order[b.id] === o)
          .map((b) => lab(b.id))
          .slice(0, 12)
          .join(" "),
    )
    .join("\n  "),
);
const top = [...g.birds].sort((a, b) => r.image[b.id] - r.image[a.id]).slice(0, 25);
console.log("image:", top.map((b) => `${lab(b.id)}=${r.image[b.id]}`).join("  "));
const topArg = [...g.birds].sort((a, b) => r.asArg[b.id] - r.asArg[a.id]).slice(0, 25);
console.log("asArg:", topArg.map((b) => `${lab(b.id)}=${r.asArg[b.id]}`).join("  "));
console.log(
  "fixes:",
  [...g.birds]
    .sort((a, b) => r.fixes[b.id] - r.fixes[a.id])
    .slice(0, 15)
    .map((b) => `${lab(b.id)}=${r.fixes[b.id]}`)
    .join("  "),
);
import { closure, expression } from "../src/derive.ts";
import { knownBirds } from "../src/known.ts";
import { runBases } from "../src/bases.ts";
const sid = (s: string) =>
  g.byKey.get(Object.keys({})[0] ?? "")?.id ?? g.birds.find((b) => nameOf(b.term) === s)!.id;
for (const s of ["B", "C", "S", "W", "S'", "H", "U", "M2"]) {
  const id = sid(s);
  console.log(
    s,
    "size",
    g.birds[id].size,
    r.madeByFn[id] === OUTSIDE ? "PRIME" : `= ${lab(r.madeByFn[id])} ( ${lab(r.madeByArg[id])} )`,
  );
}
const drops = g.birds.filter((b) => classify(b.term).drops).length,
  reps = g.birds.filter((b) => classify(b.term).repeats).length;
console.log("droppers", drops, "repeaters", reps);
let t2 = performance.now();
const base = knownBirds
  .filter((b) => b.proper && b.normal)
  .map((b) => ({ name: b.symbol, term: b.term }));
for (const c of [2, 3]) {
  t2 = performance.now();
  const cl = closure({ base, maxCost: c, budget: { steps: 200, nodes: 60 }, maxEntries: 400_000 });
  let cov = 0;
  for (const k of cl.table.keys()) if (g.byKey.has(k)) cov++;
  console.log(
    "aviary closure",
    c,
    cl.table.size,
    "covers",
    cov,
    "/",
    g.birds.length,
    Math.round(performance.now() - t2) + "ms",
  );
}
for (const [mc, me] of [
  [6, 5000],
  [7, 5000],
  [9, 20000],
] as const) {
  t2 = performance.now();
  const sets = [
    [sid("S"), sid("K")],
    [sid("K"), sid("W")],
    [sid("B"), sid("C")],
    [sid("K"), sid("S'")],
    [sid("M"), sid("K")],
  ];
  const res = runBases({
    kind: "bases",
    poolSize: S,
    targetSize: 9,
    sets,
    maxCost: mc,
    maxEntries: me,
    budget: { steps: 200, nodes: 40 },
  });
  console.log(
    mc,
    me,
    Math.round(performance.now() - t2) + "ms",
    res.scores.map((x) => `${x.ids.map(lab).join("+")}: ${x.covered}`).join(" | "),
  );
}
