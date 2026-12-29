import { expect, test } from "vite-plus/test";

import { isAffineBasis, isLinearBasis, rulesOf } from "../src/exact.ts";
import { isSumOf } from "../src/reach.ts";
import { parseArrow } from "../src/syntax.ts";
import type { Term } from "../src/term.ts";
import { range } from "../src/util.ts";
import { birdsOf, worlds } from "../src/worlds.ts";
import { rewritesAll } from "./rewriting.ts";

// The examples of Broda and Damas (1997), as they are written in the paper.

const I = parseArrow("a => a");
const B = parseArrow("a => b => c => a(b(c))");
const C = parseArrow("a => b => c => a(c)(b)");
const K = parseArrow("a => b => a");
const T = parseArrow("a => b => b(a)");
/** Their A of section 3: `A x y z u ≥ y (z u) x`. */
const A = parseArrow("a => b => c => d => b(c(d))(a)");
/** Their K2 and A of section 4: `K2 x y z ≥ x`, `A x y z u v w ≥ v w (u x) y`. */
const K2 = parseArrow("a => b => c => a");
const A6 = parseArrow("a => b => c => d => e => f => e(f)(d(a))(b)");

const rules = (js: string): string[] =>
  rulesOf(parseArrow(js)).map((rule) => `${rule.left ?? "⊗"} ⇐ ${"0".repeat(rule.zeros)}1`);

test("the rules of a bird: where each parameter sits, the last one first", () => {
  expect(rules("a => b => c => a(b(c))")).toEqual(["11 ⇐ 1", "10 ⇐ 01", "0 ⇐ 001"]);
  expect(rules("a => b => c => a(c)(b)")).toEqual(["01 ⇐ 1", "1 ⇐ 01", "00 ⇐ 001"]);
  expect(rules("a => a")).toEqual([" ⇐ 1"]);
  expect(rules("a => b => a")).toEqual(["⊗ ⇐ 1", " ⇐ 01"]);
  expect(rules("a => b => c => d => b(c(d))(a)")).toEqual([
    "011 ⇐ 1",
    "010 ⇐ 01",
    "00 ⇐ 001",
    "1 ⇐ 0001",
  ]);
});

test("a sum of integer vectors, decided", () => {
  // x − y − z = 1, x + y − 3z = 1: the equations of {I, C, B} and of {I, A}.
  expect(isSumOf([[1], [-1], [-1]])([1])).toBe(true);
  expect(isSumOf([[1], [1], [-3]])([1])).toBe(true);
  // 2z1 − 4z2 = 1 has no solution: the left side is even.
  expect(isSumOf([[2], [-4]])([1])).toBe(false);
  expect(isSumOf([[3], [-5]])([1])).toBe(true);
  expect(isSumOf([[3], [5]])([1])).toBe(false);
  // Their system Eq of {K2, A}: no solution.
  expect(
    isSumOf([
      [-4, 1],
      [2, 0],
      [2, -1],
      [-4, 0],
      [-2, -1],
    ])([1, 0]),
  ).toBe(false);
  expect(
    isSumOf([
      [1, 1],
      [0, -1],
    ])([1, 0]),
  ).toBe(true);
});

test("theorem 3.7: the bases of the linear calculus", () => {
  expect(isLinearBasis([I, C, B])).toBe(true);
  expect(isLinearBasis([I, A])).toBe(true);
  // No identity, no parentheses, a bird that is not linear: each is enough to fail.
  expect(isLinearBasis([C, B])).toBe(false);
  expect(isLinearBasis([I, C, T])).toBe(false);
  expect(isLinearBasis([I, C, B, K])).toBe(false);
  expect(isLinearBasis([I, B])).toBe(false);
});

test("theorem 4.4: the bases of the affine calculus", () => {
  expect(isAffineBasis([B, C, K])).toBe(true);
  expect(isAffineBasis([K2, A6])).toBe(false);
  expect(isAffineBasis([B, C, I])).toBe(false);
  expect(isAffineBasis([C, K])).toBe(false);
});

// A sum found by trying every small number of each step is a sum: the decision must agree.

const STEPS = [-3, -2, -1, 0, 1, 2, 3];

/** A deterministic choice of three steps of two numbers, and a target. */
interface Sample {
  readonly steps: readonly (readonly number[])[];
  readonly target: readonly number[];
}

const sample = (seed: number): Sample => {
  const pick = (rank: number): number => STEPS[(seed * 7 + rank * (seed + 3)) % STEPS.length] ?? 0;
  return {
    steps: [
      [pick(1), pick(2)],
      [pick(3), pick(4)],
      [pick(5), pick(6)],
    ],
    target: [pick(7), pick(8)],
  };
};

const TIMES = 5;

const byTrying = (one: Sample): boolean =>
  range(TIMES ** 3).some((code) => {
    const times = [code % TIMES, Math.floor(code / TIMES) % TIMES, Math.floor(code / TIMES ** 2)];
    return [0, 1].every(
      (axis) =>
        one.target[axis] ===
        (one.steps[0]?.[axis] ?? 0) * (times[0] ?? 0) +
          (one.steps[1]?.[axis] ?? 0) * (times[1] ?? 0) +
          (one.steps[2]?.[axis] ?? 0) * (times[2] ?? 0),
    );
  });

const samples = range(400).map((seed) => sample(seed));
const missed = samples.filter((one) => byTrying(one) && !isSumOf(one.steps)(one.target));

test("the decision misses no sum that trying finds", () => {
  expect(samples.filter((one) => byTrying(one)).length).toBeGreaterThan(50);
  expect(missed).toEqual([]);
});

const [linear, affine] = worlds(3);

/** The minimal bases of a world, each as one text, its birds in alphabetical order. */
const basesOf = (world: typeof linear): string[] =>
  (world?.bases ?? []).map((basis) => basis.toSorted().join(" + "));

test("the two worlds up to 3 parameters: every set is decided", () => {
  // I, T, and the birds of 3 parameters that use each one once.
  expect(linear?.birds).toBe(12);
  expect(linear?.rounds.map((round) => [round.of, round.sets, round.bases])).toEqual([
    [1, 12, 0],
    [2, 66, 0],
    [3, 220, linear?.rounds[2]?.bases],
  ]);
  expect(basesOf(linear)).toContain("a => a + a => b => c => a(b(c)) + a => b => c => a(c)(b)");
  expect(basesOf(affine)).toContain(
    "a => b => a + a => b => c => a(b(c)) + a => b => c => a(c)(b)",
  );
});

// The equations against the rewriting, on every pair and trio of linear birds of at most
// 3 parameters, and every pair of at most 4.

const sets =
  (birds: readonly Term[]) =>
  (size: number): Term[][] =>
    size === 0
      ? [[]]
      : [...birds.entries()].flatMap(([rank, bird]) =>
          sets(birds.slice(rank + 1))(size - 1).map((rest) => [bird].concat(rest)),
        );

const linearBirds = birdsOf({ allows: (uses) => uses.every((used) => used === 1) });
const compared = [...sets(linearBirds(3))(3), ...sets(linearBirds(4))(2)];
const disagreements = compared.filter((set) => isLinearBasis(set) !== rewritesAll(set));

test("the equations and the rewriting agree on every set of linear birds tried", () => {
  expect(compared).toHaveLength(220 + 7140);
  expect(compared.filter((set) => isLinearBasis(set))).toHaveLength(26 + 18);
  expect(disagreements).toEqual([]);
});
