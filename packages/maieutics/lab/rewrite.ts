import { classify } from "../src/classify.ts";
import { bodies, close, isEtaReducible } from "../src/enumerate.ts";
import { isAffineBasis, isLinearBasis, rulesOf } from "../src/exact.ts";
import { toArrow } from "../src/syntax.ts";
import type { Term } from "../src/term.ts";

// Corollary 6.2: a set is a basis iff every path rewrites to "1" with the lines of its rules.
const MAX_LENGTH = Number(process.argv[2] ?? 12);
const MAX_STATES = Number(process.argv[3] ?? 6000);
const rewrites = (rules: { left: string; right: string }[], start: string): boolean => {
  const seen = new Set([start]);
  let frontier = [start];
  while (frontier.length > 0 && !seen.has("1") && seen.size < MAX_STATES) {
    const next: string[] = [];
    for (const s of frontier)
      for (const r of rules) {
        for (let i = 0; i + r.left.length <= s.length; i += 1) {
          if (s.startsWith(r.left, i)) {
            const out = s.slice(0, i) + r.right + s.slice(i + r.left.length);
            if (out.length <= MAX_LENGTH && !seen.has(out)) {
              seen.add(out);
              next.push(out);
            }
          }
        }
      }
    frontier = next;
  }
  return seen.has("1");
};
const ALPHAS = [
  "",
  "0",
  "1",
  "00",
  "01",
  "10",
  "11",
  "000",
  "001",
  "010",
  "011",
  "100",
  "101",
  "110",
  "111",
];
const failing = (set: Term[]): string[] => {
  const rules = set
    .flatMap((t) => rulesOf(t))
    .filter((r) => r.left !== undefined)
    .map((r) => ({ left: r.left!, right: "0".repeat(r.zeros) + "1" }));
  return ALPHAS.filter((a) => !rewrites(rules, a));
};
const all = (set: Term[]): boolean => {
  const rules = set
    .flatMap((t) => rulesOf(t))
    .filter((r) => r.left !== undefined)
    .map((r) => ({ left: r.left!, right: "0".repeat(r.zeros) + "1" }));
  return ALPHAS.every((a) => rewrites(rules, a));
};
const pool = (affine: boolean) => {
  const out: Term[] = [];
  for (let p = 1; p <= 4; p += 1)
    for (let l = 1; l <= p; l += 1)
      for (const body of bodies({ params: p, leaves: l })) {
        if (isEtaReducible(body)) continue;
        const term = close(p)(body);
        const uses = classify(term).uses;
        if (affine ? uses.every((u) => u <= 1) : uses.every((u) => u === 1)) out.push(term);
      }
  return out;
};
for (const [name, birds, test] of [["affine", pool(true), isAffineBasis]] as const) {
  const t = performance.now();
  const tally = {
    "exact yes, rewriting yes": 0,
    "exact yes, rewriting NO": 0,
    "exact no, rewriting no": 0,
    "exact no, rewriting YES": 0,
  };
  const odd: string[] = [];
  for (let i = 0; i < birds.length; i += 1)
    for (let j = i + 1; j < birds.length; j += 1) {
      const set = [birds[i], birds[j]];
      const e = test(set);
      const r = all(set);
      const label = e
        ? r
          ? "exact yes, rewriting yes"
          : "exact yes, rewriting NO"
        : r
          ? "exact no, rewriting YES"
          : "exact no, rewriting no";
      tally[label] += 1;
      if (e && !r)
        odd.push(
          `${label}: ${set.map(toArrow).join(" + ")}  rules ${set
            .map((t) =>
              rulesOf(t)
                .map((r) => `${r.left ?? "⊗"}⇐${"0".repeat(r.zeros)}1`)
                .join(";"),
            )
            .join(" | ")}  failing ${JSON.stringify(failing(set))}`,
        );
    }
  console.log(name, JSON.stringify(tally), Math.round((performance.now() - t) / 1000), "s");
  for (const o of odd) console.log("   ", o);
}
