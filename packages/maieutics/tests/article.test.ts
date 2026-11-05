import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";

import { expect, test } from "vite-plus/test";

import { classify } from "../src/classify.ts";
import { parseArrow } from "../src/syntax.ts";
import { sum } from "../src/util.ts";

// article.md is held to two rules. Every block of code runs, and each `log(x); // y` prints
// what its comment says. Every number is read here from results/, and the article must
// write it the same way.

const read = (path: string): string => readFileSync(new URL(path, import.meta.url), "utf8");

const article = read("../article.md");

const blocks = [...article.matchAll(/```js\n(?<code>[\s\S]*?)```/gu)].map(
  (match) => match.groups?.["code"] ?? "",
);

/** What the comments of a block announce, in order. */
const announced = (code: string): string[] =>
  [...code.matchAll(/^log\(.*\); \/\/ (?<value>.*)$/gmu)].map(
    (match) => match.groups?.["value"] ?? "",
  );

/** What a block really prints. */
const printed = (code: string): string[] => {
  const lines: string[] = [];
  runInNewContext(code, { log: (value: unknown) => lines.push(String(value)) });
  return lines;
};

test("every block of code of the article prints what it says", () => {
  expect(blocks.length).toBeGreaterThan(5);
  expect(blocks.map((code) => printed(code))).toEqual(blocks.map((code) => announced(code)));
});

// The files of results/ are read as unknown values: what is not there is not a number.

const isList = (value: unknown): value is readonly unknown[] => Array.isArray(value);

const list = (value: unknown): readonly unknown[] => (isList(value) ? value : []);

const number = (value: unknown): number => (typeof value === "number" ? value : Number.NaN);

/** The value at a path of keys. */
const at =
  (path: readonly string[]) =>
  (value: unknown): unknown => {
    let found = value;
    for (const name of path) {
      found = typeof found === "object" && found !== null ? Reflect.get(found, name) : undefined;
    }
    return found;
  };

const load = (name: string): unknown => JSON.parse(read(`../results/${name}.json`));

const census = list(load("census"));
const known = list(load("known"));
const table = load("table");
const bases = load("bases");
const corpus = load("corpus");

const written = (value: unknown): string => number(value).toLocaleString("en-US");

const cell =
  (params: number) =>
  (leaves: number): string => {
    const found = list(at(["atoms", "cells"])(table)).find(
      (one) => at(["params"])(one) === params && at(["leaves"])(one) === leaves,
    );
    return `${written(at(["atoms"])(found))} / ${written(at(["birds"])(found))}`;
  };

const enumerated = sum(census.map((one) => number(at(["enumerated"])(one))));
const repeated = sum(census.map((one) => number(at(["etaReducible"])(one))));
const found = known.filter((one) => at(["found"])(one) === true).length;
const checked = at(["sieve", "checked"])(table);
const rounds = list(at(["minimal", "rounds"])(bases));
const gridBirds = number(at(["birds"])(table));
const primes = list(at(["primes"])(table));
const proven = primes.filter((one) => at(["proof"])(one) !== undefined).length;
const named = primes.filter((one) => !String(at(["bird"])(one)).startsWith("[")).length;
const trios = list(at(["minimal", "bases"])(bases));

/** The minimal bases that hold this function. */
const triosWith = (js: string): number =>
  trios.filter((trio) => list(at(["definitions"])(trio)).includes(js)).length;

const unnamed = primes.filter((one) => String(at(["bird"])(one)).startsWith("["));
const unused = unnamed.filter((one) => classify(parseArrow(String(at(["js"])(one)))).drops).length;
const functions = written(at(["functions"])(corpus));
/** The shapes of the code seen three times or more that are no named bird, in any order. */
const strangers = list(at(["rows"])(corpus)).filter(
  (row) =>
    number(at(["count"])(row)) >= 3 &&
    at(["named"])(row) !== true &&
    list(at(["reordered"])(row)).length === 0,
);

const shapes = new Set(list(at(["rows"])(corpus)).map((row) => String(at(["js"])(row))));

/** The sentences of the article that hold a number, rebuilt from the results. */
const sentences: readonly string[] = [
  `it listed ${written(enumerated)} functions`,
  `each of the ${written(census.length)} cases`,
  `This removes ${written(repeated)} functions. The ${written(enumerated - repeated)} that are left`,
  `${written(known.length)} birds, only to compare. He had found ${written(found)} of them`,
  `${written(found)} names for`,
  `The ${written(known.length - found)} others are outside`,
  `His answer: ${written(primes.length)} functions`,
  `Among the ${written(at(["birds"])(bases))} functions up to 10 symbols, ${written(at(["atoms", "total"])(table))} are atoms`,
  ...[1, 2, 3].map((params) =>
    [params, ...[1, 2, 3, 4].map((leaves) => cell(params)(leaves))].join("|"),
  ),
  `among the ${written(at(["minimal", "birds"])(bases))} smallest`,
  ...rounds.map((round) =>
    ["sets", "ruledOut", "bases", "notDecided"].map((name) => written(at([name])(round))).join("|"),
  ),
  `and ${written(trios.length)} trios`,
  `One surprise in the ${written(trios.length)}`,
  `in ${written(triosWith("a => b => c => b(a(c))"))} of them: do`,
  `Of the ${written(primes.length)} functions that nothing smaller builds, ${written(named)} have a name in the tables. ${written(primes.length - named)} have none`,
  `${written(unused)} of the ${written(unnamed.length)} have a parameter they never use`,
  `He read ${functions} functions and found ${written(at(["birds"])(corpus))} different shapes. ${written(at(["named"])(corpus))} shapes have a name, and they cover ${written(at(["functionsOnNamed"])(corpus))} of the ${functions} functions`,
  `The machine listed ${written(enumerated)} functions. ${written(repeated)} said the same thing as a shorter one`,
  `Of the ${written(enumerated - repeated)} that are left, the books name ${written(known.length)}. All but ${written(primes.length)} are made of smaller ones`,
  `Of those ${written(primes.length)}, ${written(unnamed.length)} had no name`,
  `one of them up to 12 symbols, ${written(gridBirds)} functions`,
  `each to each other: ${written(gridBirds * gridBirds)} products`,
  `all ${written(at(["bricks", "rebuilt"])(bases))} functions up to 10 symbols were rebuilt`,
  `every one of the ${written(at(["found"])(checked))} recipes`,
  `They agree ${written(at(["confirmed"])(checked))} times`,
  `"${written(primes.length)} that nothing smaller builds": for ${written(proven)} of them it is proven. For the ${written(primes.length - proven)} others`,
];

/** The article with the padding of its tables removed, so that a row can be compared. */
const compact = article.replaceAll(/ *\| */gu, "|");

const missing = sentences.filter(
  (sentence) => !article.includes(sentence) && !compact.includes(sentence),
);

test("every number of the article is the one of the results", () => {
  expect(missing).toEqual([]);
  // "Every shape that comes back three times or more is a named bird."
  expect(strangers).toEqual([]);
  // "None of the 29 is the shape of a function in my code."
  expect(unnamed.filter((one) => shapes.has(String(at(["js"])(one))))).toEqual([]);
});
