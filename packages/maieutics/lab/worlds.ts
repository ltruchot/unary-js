import { classify } from "../src/classify.ts";
import { bodies, close, isEtaReducible } from "../src/enumerate.ts";
import { isAffineBasis, isLinearBasis } from "../src/exact.ts";
import { toArrow } from "../src/syntax.ts";
import type { Term } from "../src/term.ts";

const maxParams = Number(process.argv[2] ?? 4);
const linear: Term[] = [];
const affine: Term[] = [];
for (let p = 1; p <= maxParams; p += 1) {
  for (let l = 1; l <= p; l += 1) {
    for (const body of bodies({ params: p, leaves: l })) {
      if (isEtaReducible(body)) continue;
      const term = close(p)(body);
      const uses = classify(term).uses;
      if (uses.every((u) => u <= 1)) affine.push(term);
      if (uses.every((u) => u === 1)) linear.push(term);
    }
  }
}
console.log("linear birds", linear.length, "affine birds", affine.length);
const run = (name: string, pool: Term[], test: (set: Term[]) => boolean, maxK: number) => {
  const found: Term[][] = [];
  const t = performance.now();
  const rec = (
    start: number,
    set: Term[],
    k: number,
    counts: { sets: number; bases: number; hold: number },
  ) => {
    if (set.length === k) {
      counts.sets += 1;
      if (found.some((f) => f.every((x) => set.includes(x)))) {
        counts.hold += 1;
        return;
      }
      if (test(set)) {
        counts.bases += 1;
        found.push(set);
      }
      return;
    }
    for (let i = start; i < pool.length; i += 1) rec(i + 1, [...set, pool[i]], k, counts);
  };
  for (let k = 1; k <= maxK; k += 1) {
    const counts = { sets: 0, bases: 0, hold: 0 };
    rec(0, [], k, counts);
    console.log(
      name,
      "sets of",
      k,
      JSON.stringify(counts),
      Math.round((performance.now() - t) / 1000),
      "s",
    );
  }
  for (const f of found.slice(0, 8)) console.log("   ", f.map(toArrow).join("  +  "));
};
run("linear", linear, isLinearBasis, 3);
run("affine", affine, isAffineBasis, Number(process.argv[3] ?? 2));
