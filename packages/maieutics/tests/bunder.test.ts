import { expect, test } from "vite-plus/test";

import { closure } from "../src/derive.ts";
import { gridUpTo } from "../src/grid.ts";
import { parseArrow, toArrow } from "../src/syntax.ts";
import { isProper, peel } from "../src/term.ts";
import type { Term } from "../src/term.ts";
import { range } from "../src/util.ts";
import { budget } from "./helpers.ts";

// Bunder, "Lambda terms definable as combinators" (1996), describes exactly what some sets
// of birds build, with eta as here. For the birds, his classes read on the body:
//
// - theorem 1: B C I builds the birds that use each parameter once; B C K, at most once;
//   B C I W, at least once;
// - theorem 4: B B' I and B B' I W build, among those, the birds where in every application
//   the latest parameter of the left side is not later than the latest of the right side
//   (his "hereditary right maximal" terms).
//
// Two checks of `closure` against a theorem it knows nothing of: every bird it builds is in
// the class, and every bird of the class up to a size is built. The size and the cost are
// the limits of the search, not part of the statement.

const definitions = {
  B: "a => b => c => a(b(c))",
  "B'": "a => b => c => b(a(c))",
  C: "a => b => c => a(c)(b)",
  I: "a => a",
  K: "a => b => a",
  W: "a => b => a(b)(b)",
};

type Name = keyof typeof definitions;

/** How many times the parameter of each de Bruijn index is written in a body. */
const uses =
  (body: Term) =>
  (index: number): number => {
    if (body.tag === "var") {
      return body.index === index ? 1 : 0;
    }
    if (body.tag === "lam") {
      return 0;
    }
    return uses(body.fn)(index) + uses(body.arg)(index);
  };

const usesOf = (term: Term): readonly number[] => {
  const { params, body } = peel(term);
  return range(params).map((index) => uses(body)(index));
};

const once = (term: Term): boolean => usesOf(term).every((count) => count === 1);
const atMostOnce = (term: Term): boolean => usesOf(term).every((count) => count <= 1);
const atLeastOnce = (term: Term): boolean => usesOf(term).every((count) => count >= 1);

/** The smallest de Bruijn index of a body: its latest parameter. */
const latest = (body: Term): number => {
  if (body.tag === "var") {
    return body.index;
  }
  if (body.tag === "lam") {
    return 0;
  }
  return Math.min(latest(body.fn), latest(body.arg));
};

const isRightMaximal = (body: Term): boolean => {
  if (body.tag !== "app") {
    return body.tag === "var";
  }
  return isRightMaximal(body.fn) && isRightMaximal(body.arg) && latest(body.fn) >= latest(body.arg);
};

const rightMaximal = (term: Term): boolean => isRightMaximal(peel(term).body);

const onceInOrder = (term: Term): boolean => once(term) && rightMaximal(term);
const atLeastOnceInOrder = (term: Term): boolean => atLeastOnce(term) && rightMaximal(term);

interface Claim {
  readonly base: readonly Name[];
  readonly inClass: (term: Term) => boolean;
  readonly maxCost: number;
  /** Every bird of the class up to this size is built within `maxCost`. */
  readonly size: number;
}

const check = (claim: Claim): { readonly outside: string[]; readonly missing: string[] } => {
  const { table, get } = closure({
    base: claim.base.map((name) => ({ name, term: parseArrow(definitions[name]) })),
    maxCost: claim.maxCost,
    maxEntries: 300_000,
    budget,
  });
  return {
    outside: [...table.values()]
      .filter((found) => isProper(found.term) && !claim.inClass(found.term))
      .map((found) => toArrow(found.term)),
    missing: gridUpTo(claim.size)
      .birds.filter((bird) => claim.inClass(bird.term) && get(bird.key) === undefined)
      .map((bird) => toArrow(bird.term)),
  };
};

const nothing = { outside: [], missing: [] };

test("B C I builds the birds that use each parameter once, and only them", () => {
  expect(check({ base: ["B", "C", "I"], inClass: once, maxCost: 8, size: 10 })).toEqual(nothing);
});

test("B C K builds the birds that use each parameter at most once, and only them", () => {
  expect(check({ base: ["B", "C", "K"], inClass: atMostOnce, maxCost: 8, size: 6 })).toEqual(
    nothing,
  );
});

test("B C I W builds the birds that use each parameter at least once, and only them", () => {
  expect(check({ base: ["B", "C", "I", "W"], inClass: atLeastOnce, maxCost: 7, size: 7 })).toEqual(
    nothing,
  );
});

test("B B' I builds the birds whose parameters come once and in order", () => {
  expect(check({ base: ["B", "B'", "I"], inClass: onceInOrder, maxCost: 9, size: 10 })).toEqual(
    nothing,
  );
  // The flip is not one of them: without C, the order of the parameters is kept.
  expect(onceInOrder(parseArrow(definitions.C))).toBe(false);
});

test("B B' I W builds the birds whose parameters come at least once and in order", () => {
  expect(
    check({ base: ["B", "B'", "I", "W"], inClass: atLeastOnceInOrder, maxCost: 7, size: 8 }),
  ).toEqual(nothing);
});
