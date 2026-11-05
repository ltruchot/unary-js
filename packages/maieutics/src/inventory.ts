import { UNDECIDED } from "./algebra.ts";
import { gridUpTo } from "./grid.ts";
import type { Grid } from "./grid.ts";
import { normalize } from "./reduce.ts";
import type { Budget } from "./reduce.ts";
import { key } from "./term.ts";
import type { Term } from "./term.ts";

// The inventory: a table from two normal forms to the normal form of their application. It
// starts with the birds of a grid, and learns every product it is asked for. A program made
// of birds is then reduced bottom-up, by lookups: a product is never computed twice.

/** A program: a bird of the grid (its id), or the application of a program to another. */
export type Program = number | readonly [Program, Program];

/** The ids of the inventory fit in this many values, so a pair of ids is one number. */
const RADIX = 2 ** 26;

export class Inventory {
  public readonly grid: Grid;
  private readonly budget: Budget;
  private readonly ids = new Map<string, number>();
  private readonly terms: Term[] = [];
  private readonly products = new Map<number, number>();

  public constructor(options: { readonly maxSize: number; readonly budget: Budget }) {
    this.grid = gridUpTo(options.maxSize);
    this.budget = options.budget;
    for (const bird of this.grid.birds) {
      this.intern(bird.term);
    }
  }

  /** The number of normal forms known, and of products known. */
  public get counts(): { readonly terms: number; readonly products: number } {
    return { terms: this.terms.length, products: this.products.size };
  }

  private intern(term: Term): number {
    const text = key(term);
    const known = this.ids.get(text);
    if (known !== undefined) {
      return known;
    }
    this.ids.set(text, this.terms.length);
    return this.terms.push(term) - 1;
  }

  /** The id of X(Y), computed the first time and looked up afterwards. */
  private product(fn: number): (arg: number) => number {
    return (arg) => {
      const pair = fn * RADIX + arg;
      const known = this.products.get(pair);
      if (known !== undefined) {
        return known;
      }
      const fnTerm = this.terms[fn];
      const argTerm = this.terms[arg];
      const term =
        fnTerm === undefined || argTerm === undefined
          ? undefined
          : normalize(this.budget)({ tag: "app", fn: fnTerm, arg: argTerm });
      const id = term === undefined ? UNDECIDED : this.intern(term);
      this.products.set(pair, id);
      return id;
    };
  }

  /** Fills the table with every product of two birds of the grid. */
  public warm(): this {
    for (const fn of this.grid.birds) {
      for (const arg of this.grid.birds) {
        this.product(fn.id)(arg.id);
      }
    }
    return this;
  }

  private fold(program: Program): number {
    if (typeof program === "number") {
      return program;
    }
    const fn = this.fold(program[0]);
    const arg = fn === UNDECIDED ? UNDECIDED : this.fold(program[1]);
    return arg === UNDECIDED ? UNDECIDED : this.product(fn)(arg);
  }

  /** The lambda term of a program. */
  public termOf(program: Program): Term {
    if (typeof program === "number") {
      const term = this.terms[program];
      if (term === undefined) {
        throw new Error(`No bird ${String(program)} in the inventory.`);
      }
      return term;
    }
    return { tag: "app", fn: this.termOf(program[0]), arg: this.termOf(program[1]) };
  }

  /** The normal form of a program, computed by the reducer alone. */
  public evaluatePlain(program: Program): Term | undefined {
    return normalize(this.budget)(this.termOf(program));
  }

  /**
   * The normal form of a program, with the table. When a sub-program has no normal form
   * within the budget, the whole program goes to the reducer, which may still discard it.
   */
  public evaluate(program: Program): Term | undefined {
    const id = this.fold(program);
    return id === UNDECIDED ? this.evaluatePlain(program) : this.terms[id];
  }
}

const MODULUS = 2_147_483_647;
const MULTIPLIER = 48_271;

/** A reproducible source of integers below a bound (the Park-Miller generator). */
export const randomSource = (seed: number): ((bound: number) => number) => {
  let state = seed;
  return (bound) => {
    state = (state * MULTIPLIER) % MODULUS;
    return Math.floor((state / MODULUS) * bound);
  };
};

export interface RandomProgram {
  readonly leaves: number;
  /** The number of birds to pick from: the ids below it. */
  readonly birds: number;
  readonly next: (bound: number) => number;
}

/** A random program with a given number of birds. */
export const randomProgram = (options: RandomProgram): Program => {
  if (options.leaves === 1) {
    return options.next(options.birds);
  }
  const left = 1 + options.next(options.leaves - 1);
  return [
    randomProgram({ ...options, leaves: left }),
    randomProgram({ ...options, leaves: options.leaves - left }),
  ];
};
