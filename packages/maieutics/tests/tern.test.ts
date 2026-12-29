import { expect, test } from "vite-plus/test";

import { classify } from "../src/classify.ts";
import { closure } from "../src/derive.ts";
import { knownBirds, nameOf } from "../src/known.ts";
import { reorderedNames } from "../src/reorder.ts";
import { parseArrow } from "../src/syntax.ts";
import { apply, key } from "../src/term.ts";
import { normalText } from "./helpers.ts";

// The bird the article ends on: it picks one of two functions, then applies it.

const tern = parseArrow("a => b => c => d => e => a(b(e))(c)(d)(e)");
/** Its strict sister applies both functions, then picks a result. */
const strict = parseArrow("a => b => c => d => e => a(b(e))(c(e))(d(e))");

test("a bird in another order of its parameters is found by its name", () => {
  // The dove is f(x)(g(y)) taking f, x, g, y.
  expect(reorderedNames(parseArrow("a => b => c => d => a(c)(b(d))"))).toContain("D");
  expect(reorderedNames(parseArrow("a => b => c => d => e => a(b(e))(c(e))(d)"))).toEqual(["Φ"]);
});

test("the tern has no name, in any order of its parameters", () => {
  expect(nameOf(tern)).toBeUndefined();
  expect(reorderedNames(tern)).toEqual([]);
  expect(reorderedNames(strict)).toEqual([]);
  expect(classify(tern).signature).toBe("BCW");
});

const named = knownBirds
  .filter((bird) => bird.proper && bird.normal !== undefined)
  .map((bird) => ({ name: bird.symbol, term: bird.term }));

test("three named birds do not build the tern", () => {
  const { get, truncated } = closure({
    base: named,
    maxCost: 3,
    maxEntries: 400_000,
    budget: { steps: 400, nodes: 200 },
  });
  expect(truncated).toBe(false);
  expect(get(key(tern))).toBeUndefined();
  // The search does build birds of that size: the phoenix with one more parameter.
  expect(get(key(parseArrow("a => b => c => d => e => a(b(e))(c(e))(d)")))).toBeDefined();
});

const identity = parseArrow("a => a");

/** The tern, given a boolean that chooses by itself, two constant branches and the boolean. */
const decide = (answer: string): string =>
  normalText(
    apply(tern)([
      identity,
      identity,
      parseArrow("x => p => q => p"),
      parseArrow("x => p => q => q"),
      parseArrow(answer),
    ]),
  );

test("with booleans that choose by themselves, the tern is if-then-else", () => {
  expect(decide("a => b => a")).toBe("a => b => a");
  expect(decide("a => b => b")).toBe("a => b => b");
});
