import { expect, test } from "vite-plus/test";

import { toBricks } from "../src/abstraction.ts";
import { OUTSIDE } from "../src/algebra.ts";
import { runBases } from "../src/bases.ts";
import { closure, expression } from "../src/derive.ts";
import { gridUpTo } from "../src/grid.ts";
import { parseArrow } from "../src/syntax.ts";
import { bird, budget, keyOf, normalText } from "./helpers.ts";

const grid = gridUpTo(10);

const idOf = (symbol: string): number => grid.get(keyOf(symbol))?.id ?? OUTSIDE;

const generator = (
  symbol: string,
): { readonly name: string; readonly term: (typeof grid.birds)[number]["term"] } => ({
  name: symbol,
  term: bird(symbol).term,
});

test("S and K rebuild the small birds, and the machine shows how", () => {
  const { get } = closure({
    base: [generator("S"), generator("K")],
    maxCost: 8,
    maxEntries: 100_000,
    budget,
  });
  expect(expression(get)(keyOf("I"))).toBe("S (S K)");
  expect(expression(get)(keyOf("B"))).toBe("S (K S) K");
  expect(expression(get)(keyOf("W"))).toBe("S S (S K)");
  expect(expression(get)(keyOf("T"))).toBe("S (K (S (S (S K)))) K");
  expect(get(keyOf("C"))).toBeUndefined();
});

test("bracket abstraction rebuilds every bird of the grid from S, K and I", () => {
  const birds = gridUpTo(9).birds.map((one) => one.term);
  expect(birds.map((term) => normalText(toBricks(term).term))).toEqual(
    birds.map((term) => normalText(term)),
  );
  expect(toBricks(parseArrow("a => b => a")).expression).toBe("S (K K) I");
  expect(toBricks(parseArrow("a => b => a")).cost).toBe(4);
});

test("a set of birds is scored on what it rebuilds, and proven when it rebuilds S and K", () => {
  const { scores } = runBases({
    kind: "bases",
    poolSize: 10,
    targetSize: 9,
    sets: [
      [idOf("S"), idOf("K")],
      [idOf("B"), idOf("C")],
    ],
    maxCost: 10,
    maxEntries: 50_000,
    budget,
    until: [keyOf("S"), keyOf("K"), keyOf("C")],
  });
  expect(scores.map((score) => score.proofs)).toEqual([
    ["S", "K", "S (K (S S (K K))) (S (K K) S)"],
    undefined,
  ]);
  expect(scores.map((score) => score.covered > 10)).toEqual([true, true]);
});
