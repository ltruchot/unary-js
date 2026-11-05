import { expect, test } from "vite-plus/test";

import { readSource } from "../src/hidden.ts";
import { toArrow } from "../src/syntax.ts";

// The bird hidden in a function: its parameters, and before them a hole for each thing that
// comes from outside, in the order they appear.

const birds = (source: string): string[] =>
  readSource(source).found.map((hidden) => `${hidden.name}: ${toArrow(hidden.bird)}`);

test("a function made of its parameters is its own bird", () => {
  expect(birds("const compose = (f) => (g) => (x) => f(g(x));")).toEqual([
    "compose: a => b => c => a(b(c))",
  ]);
  expect(birds("const store = (a) => (f) => f(a);")).toEqual(["store: a => b => b(a)"]);
});

test("a name from outside is a hole, placed before the parameters", () => {
  expect(birds("const nand = (b1) => (b2) => not(and(b1)(b2));")).toEqual([
    "nand: a => b => c => d => a(b(c)(d))",
  ]);
  // The same name is the same hole: it is repeated.
  expect(birds("const square = (n) => multiply(n)(n);")).toEqual(["square: a => b => a(b)(b)"]);
});

test("the types and the parentheses of TypeScript do not count", () => {
  expect(
    birds("const compose = <B, C>(f: (b: B) => C) => <A>(g: (a: A) => B) => (a: A): C => f(g(a));"),
  ).toEqual(["compose: a => b => c => a(b(c))"]);
  expect(birds("const twice = <T>(f: (x: T) => T) => (x: T): T => (f)(f<T>(x)!);")).toEqual([
    "twice: a => b => a(a(b))",
  ]);
});

test("an operator is one hole, applied to the parameters and the calls it holds", () => {
  // `b === a` is a hole applied to b, then a: the arguments are exchanged.
  expect(birds("const equals = (a) => (b) => b === a;")).toEqual([
    "equals: a => b => c => a(c)(b)",
  ]);
  // A wrapped operator says the same thing as the operator: the identity, by eta.
  expect(birds("const add = (a) => (b) => a + b;")).toEqual(["add: a => a"]);
  expect(birds("const length = (xs) => xs.length;")).toEqual(["length: a => a"]);
});

test("a function with no parameter drops one", () => {
  expect(birds("const t = () => true;")).toEqual(["t: a => b => a"]);
});

test("an inner function is read too, and is a hole of the outer one", () => {
  expect(birds("const map = (f) => reduce([])((acc) => (cur) => [...acc, f(cur)]);")).toEqual([
    "map: a => b => c => d => a(b)(c(d))",
    "(inner): a => b => c => d => a(c)(b(d))",
  ]);
});

test("a function with a block, or with two parameters, is left out and counted", () => {
  const reading = readSource("const f = (a) => { return a; }; const g = (a, b) => a(b);");
  expect(reading.found).toEqual([]);
  expect(reading.skipped).toBe(2);
});

const patterns = (source: string): string[] =>
  readSource(source).found.flatMap((hidden) => hidden.patterns.map((one) => toArrow(one)));

test("each call inside a function has a pattern: its names in the order they appear", () => {
  // The whole body, then `cond(a)`, `f(a)` and `g(a)` behind the operator: three times `a => a`.
  expect(patterns("const ifElse = (cond) => (f) => (g) => (a) => cond(a) ? f(a) : g(a);")).toEqual([
    "a => b => c => d => e => a(b(c))(d(c))(e(c))",
    "a => a",
    "a => a",
    "a => a",
  ]);
  // `and(b1)` inside `and(b1)(b2)` is not a call of its own.
  expect(patterns("const nand = (b1) => (b2) => not(and(b1)(b2));")).toEqual([
    "a => b => c => d => a(b(c)(d))",
    "a => a",
  ]);
});
