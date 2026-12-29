import { expect, test } from "vite-plus/test";

import { runBases } from "../src/bases.ts";
import { SK_KEYS } from "../src/bricks.ts";
import { isEligible, subsets } from "../src/cores.ts";
import { gridUpTo } from "../src/grid.ts";
import { parseArrow } from "../src/syntax.ts";
import { key } from "../src/term.ts";
import { budget } from "./helpers.ts";

const pool = gridUpTo(8).birds;

const idOf = (js: string): number => pool.findIndex((bird) => bird.key === key(parseArrow(js)));

const B = idOf("a => b => c => a(b(c))");
const C = idOf("a => b => c => a(c)(b)");
const K = idOf("a => b => a");
const KITE = idOf("a => b => b");
const W = idOf("a => b => a(b)(b)");
const Q = idOf("a => b => c => b(a(c))");
/** K after M: it drops an argument and repeats the other. */
const DROP_AND_REPEAT = idOf("a => b => a(a)");

const [three, noDrop, pair, kiteWarblerQueer] = runBases({
  kind: "bases",
  poolSize: 8,
  targetSize: 8,
  sets: [
    [DROP_AND_REPEAT, C, B],
    [B, C, W],
    [K, W],
    [KITE, W, Q],
  ],
  maxCost: 1000,
  maxEntries: Number.POSITIVE_INFINITY,
  budget,
  until: SK_KEYS,
  through: 11,
}).scores;

test("every set of a number of birds, once", () => {
  expect(subsets([1, 2, 3, 4, 5])(3)).toHaveLength(10);
  expect(subsets([1, 2, 3])(2)).toEqual([
    [1, 2],
    [1, 3],
    [2, 3],
  ]);
  expect(subsets([1, 2, 3])(1)).toEqual([[1], [2], [3]]);
});

test("the four proofs that a set is not a basis", () => {
  expect(isEligible(pool)([B, C, W])).toBe(false);
  expect(isEligible(pool)([B, C, K])).toBe(false);
  expect(isEligible(pool)([B, C, K, W])).toBe(true);
  // Two parameters only: it drops and it repeats, and still cannot be a basis by itself.
  expect(isEligible(pool)([DROP_AND_REPEAT])).toBe(false);
  expect(isEligible(pool)([DROP_AND_REPEAT, K, W])).toBe(false);
  // It drops, repeats, has three parameters, and no parentheses anywhere.
  expect(isEligible(pool)([DROP_AND_REPEAT, C])).toBe(false);
  expect(isEligible(pool)([DROP_AND_REPEAT, C, B])).toBe(true);
});

test("three birds that build S and K, confirmed by the second reducer", () => {
  expect(three?.proofs).toHaveLength(2);
  expect(three?.verdicts).toEqual(["confirmed", "confirmed"]);
  expect(noDrop?.proofs).toBeUndefined();
  expect(pair?.proofs).toBeUndefined();
});

test("an expression too long for the step-by-step reducer is confirmed at once by the fast one", () => {
  expect(kiteWarblerQueer?.costs?.[0]).toBeGreaterThan(100);
  expect(kiteWarblerQueer?.verdicts).toEqual(["confirmed at once", "confirmed"]);
});
