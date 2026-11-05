import { expect, test } from "vite-plus/test";

import { gridUpTo } from "../src/grid.ts";
import { knownBirds, nameOf } from "../src/known.ts";
import { findPrimes } from "../src/primes.ts";
import { parseBirds, toLambda } from "../src/syntax.ts";
import { arrow, budget, normalText } from "./helpers.ts";

const found = findPrimes({ through: 11, budget });
const { birds } = gridUpTo(11);

const lambdaOf = (id: number): string => {
  const one = birds[id];
  return one === undefined ? "?" : (nameOf(one.term) ?? toLambda(one.term));
};

const named = (text: string) =>
  knownBirds.find((known) => known.symbol === text)?.term ??
  birds.find((one) => `[${toLambda(one.term)}]` === text)?.term;

/** The normal form of an expression in the notation of the bird tables. */
const built = (text = "I"): string => normalText(parseBirds(named)(text));

test("the primes rebuild every bird up to size 10, through birds up to size 11", () => {
  expect(found.reach.filter((one) => one.size <= 10).map((one) => one.birds - one.rebuilt)).toEqual(
    [0, 0, 0, 0, 0, 0, 0, 0, 0],
  );
  const hummingbird = birds.find((one) => nameOf(one.term) === "H");
  expect(built(found.builtBy[String(hummingbird?.id)])).toBe(arrow("a => b => c => a(b)(c)(b)"));
});

test("the primes: the birds that smaller birds do not build", () => {
  expect(found.bySize.map((one) => [one.size, one.birds, one.primes])).toEqual([
    [2, 1, 1],
    [3, 2, 2],
    [4, 4, 2],
    [5, 7, 3],
    [6, 14, 7],
    [7, 34, 13],
    [8, 83, 22],
  ]);
  expect(found.bySize.every((one) => one.saturated)).toBe(true);
  const primes = found.primes.map((one) => lambdaOf(one.id));
  expect(primes).toEqual(expect.arrayContaining(["I", "K", "M", "T", "W", "B", "C"]));
  expect(primes).toContain("CKM");
  expect(
    found.primes.filter((one) => one.proof !== undefined).map((one) => lambdaOf(one.id)),
  ).toEqual(["I", "Ki", "K", "M"]);
});

test("the primes stop: below size 9 they build S and K, which build every bird", () => {
  expect(found.ceiling?.size).toBe(9);
  expect(built(found.ceiling?.starling)).toBe(arrow("a => b => c => a(c)(b(c))"));
  expect(built(found.ceiling?.kestrel)).toBe(arrow("a => b => a"));
});
