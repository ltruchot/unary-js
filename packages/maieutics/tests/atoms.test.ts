import { expect, test } from "vite-plus/test";

import { findAtoms } from "../src/atoms.ts";
import { gridUpTo } from "../src/grid.ts";
import { nameOf } from "../src/known.ts";
import { findPrimes } from "../src/primes.ts";
import { budget } from "./helpers.ts";

const options = { through: 11, budget };
const atoms = findAtoms({ ...options, upTo: 10 });
const primes = findPrimes(options);
const { birds } = gridUpTo(11);
const ids = new Set(atoms.atoms.map((atom) => atom.id));

const atomsIn = (cell: { readonly params: number; readonly leaves: number }): number[] =>
  atoms.cells
    .filter((one) => one.params === cell.params && one.leaves === cell.leaves)
    .map((one) => one.atoms);

/** The cells of one parameter where a bird is not an atom. */
const builtWithOneParameter = atoms.cells.filter(
  (cell) => cell.params === 1 && cell.atoms !== cell.birds,
);

const named = (symbol: string): number => birds.findIndex((bird) => nameOf(bird.term) === symbol);

test("every prime is an atom: a measure only adds birds below", () => {
  expect(primes.primes.filter((prime) => !ids.has(prime.id))).toEqual([]);
  expect(atoms.atoms.length).toBeGreaterThan(primes.primes.length);
});

test("the atoms: every bird of one parameter, and none where S and its makers are below", () => {
  expect(builtWithOneParameter).toEqual([]);
  expect(atomsIn({ params: 3, leaves: 4 })).toEqual([0]);
  expect(atomsIn({ params: 4, leaves: 3 })).toEqual([0]);
  expect(["B", "C", "K", "W", "M", "T"].map((symbol) => ids.has(named(symbol)))).toEqual(
    ["B", "C", "K", "W", "M", "T"].map(() => true),
  );
  expect(["S", "H", "M2"].map((symbol) => ids.has(named(symbol)))).toEqual([false, false, true]);
});

test("the second reducer confirms every expression the searches found", () => {
  expect(atoms.checked.found).toBeGreaterThan(900);
  expect(atoms.checked.confirmed).toBe(atoms.checked.found);
  expect(primes.checked.found).toBeGreaterThan(3000);
  expect(primes.checked.confirmed).toBe(primes.checked.found);
  expect(atoms.checked.refuted + primes.checked.refuted).toBe(0);
});
