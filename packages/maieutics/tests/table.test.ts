import { expect, test } from "vite-plus/test";

import { OUTSIDE, runRows } from "../src/algebra.ts";
import { fromIdentity, isGrowing } from "../src/families.ts";
import { gridUpTo } from "../src/grid.ts";
import { Inventory, randomProgram, randomSource } from "../src/inventory.ts";
import { nameOf } from "../src/known.ts";
import { parseArrow, toLambda } from "../src/syntax.ts";
import { key } from "../src/term.ts";
import type { Term } from "../src/term.ts";
import { range } from "../src/util.ts";
import { bird, budget, keyOf } from "./helpers.ts";

const grid = gridUpTo(10);
const rows = runRows({ kind: "rows", maxSize: 10, from: 0, to: grid.birds.length, budget });

/** The names of the birds of the grid that pass a test: the unnamed ones are left out. */
const named = (keep: (id: number) => boolean): string[] =>
  grid.birds.flatMap((one) => {
    const name = nameOf(one.term);
    return name === undefined || !keep(one.id) ? [] : [name];
  });

const idOf = (symbol: string): number => grid.get(keyOf(symbol))?.id ?? OUTSIDE;

const isPrime = (symbol: string): boolean =>
  rows.madeByFn[idOf(symbol)] === OUTSIDE && rows.composedOuter[idOf(symbol)] === OUTSIDE;

const composed = (text: string): (string | undefined)[] =>
  [rows.composedOuter, rows.composedInner].map((column) => {
    const factor = grid.birds[column[grid.get(key(parseArrow(text)))?.id ?? OUTSIDE] ?? OUTSIDE];
    return factor === undefined ? undefined : nameOf(factor.term);
  });

const factors = (symbol: string): (string | undefined)[] =>
  [rows.madeByFn, rows.madeByArg].map((column) => {
    const factor = grid.birds[column[idOf(symbol)] ?? OUTSIDE];
    return factor === undefined ? undefined : nameOf(factor.term);
  });

const family = (symbol: string): string[] =>
  fromIdentity(budget)(4)(bird(symbol).term).members.map((member) => toLambda(member));

const keyText = (term: Term | undefined): string => (term === undefined ? "none" : key(term));

test("the application table: the only idempotent, the involution", () => {
  expect(named((id) => rows.self[id] === id)).toEqual(["I"]);
  expect(named((id) => rows.order[id] === 2)).toEqual(["C"]);
  expect(rows.inGrid + rows.outside + rows.improper + rows.undecided).toBe(grid.birds.length ** 2);
});

test("the primes: the classic birds are, the removed ones are products", () => {
  expect(["I", "K", "M", "T", "W", "B", "C", "S"].map((symbol) => isPrime(symbol))).toEqual(
    range(8).map(() => true),
  );
  expect(factors("M2")).toEqual(["B", "M"]);
  expect(factors("W*")).toEqual(["B", "W"]);
  expect(factors("U")).toEqual(["L", "O"]);
});

test("the primes: a composition of two smaller birds is not one", () => {
  // `a => b => a(a)` is K after M: no product of two smaller birds gives it.
  expect(composed("a => b => a(a)")).toEqual(["K", "M"]);
  expect(isPrime("B")).toBe(true);
});

test("families grown from the identity", () => {
  expect(family("K")).toEqual(["λab.b", "λabc.c", "λabcd.d", "λabcde.e"]);
  expect(family("W")).toEqual(["λa.aa", "λa.aaa", "λa.aaaa", "λa.aaaaa"]);
  const successor = parseArrow("n => f => x => f(n(f)(x))");
  const numbers = fromIdentity(budget)(4)(successor);
  expect(numbers.members.map((member) => toLambda(member))).toEqual([
    "λab.a(ab)",
    "λab.a(a(ab))",
    "λab.a(a(a(ab)))",
    "λab.a(a(a(a(ab))))",
  ]);
  expect(isGrowing(numbers)).toBe(true);
  expect(fromIdentity(budget)(4)(bird("B").term).end).toBe("cycle");
});

test("the inventory reduces as the reducer does", () => {
  const inventory = new Inventory({ maxSize: 8, budget }).warm();
  const next = randomSource(2020);
  const programs = range(300).map(() =>
    randomProgram({ leaves: 2 + next(7), birds: inventory.grid.birds.length, next }),
  );
  const decided = programs.filter((program) => inventory.evaluatePlain(program) !== undefined);
  expect(decided.length).toBeGreaterThan(200);
  expect(decided.map((program) => keyText(inventory.evaluate(program)))).toEqual(
    decided.map((program) => keyText(inventory.evaluatePlain(program))),
  );
});
