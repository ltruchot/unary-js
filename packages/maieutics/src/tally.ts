// The codes of the application table, and the running totals of the rows computed so far.

import { IMPROPER, OUTSIDE, UNDECIDED } from "./codes.ts";
import { Makers } from "./makers.ts";

export { IMPROPER, OUTSIDE, UNDECIDED } from "./codes.ts";

/** What a set of rows says about every bird of the grid. */
export interface Columns {
  /** In how many products of these rows that are birds of the grid it is the argument. */
  readonly asArg: readonly number[];
  /** The function and the argument of a product of two strictly smaller birds that gives it. */
  readonly madeByFn: readonly number[];
  readonly madeByArg: readonly number[];
  /** The outer and the inner bird of a composition of two strictly smaller birds that gives it. */
  readonly composedOuter: readonly number[];
  readonly composedInner: readonly number[];
}

export interface Outcomes {
  /** The products that are birds of the grid. */
  readonly inGrid: number;
  readonly outside: number;
  readonly undecided: number;
  readonly improper: number;
}

/** What the rows computed so far say about the birds: it adds up, row after row. */
export class Tally {
  /** The products X(Y). */
  public readonly products: Makers;
  /** The compositions `v => X(Y(v))`. */
  public readonly compositions: Makers;
  private readonly asArg: number[];
  private readonly outcomes = { inGrid: 0, outside: 0, undecided: 0, improper: 0 };

  public constructor(total: number) {
    this.asArg = Array.from({ length: total }, () => 0);
    this.products = new Makers(total);
    this.compositions = new Makers(total);
  }

  public get columns(): Columns & Outcomes {
    return {
      asArg: this.asArg,
      madeByFn: this.products.first,
      madeByArg: this.products.second,
      composedOuter: this.compositions.first,
      composedInner: this.compositions.second,
      ...this.outcomes,
    };
  }

  /** Counts a product by its outcome. */
  public count(product: number): void {
    if (product === UNDECIDED) {
      this.outcomes.undecided += 1;
    } else if (product === OUTSIDE) {
      this.outcomes.outside += 1;
    } else if (product === IMPROPER) {
      this.outcomes.improper += 1;
    } else {
      this.outcomes.inGrid += 1;
    }
  }

  public usedAsArg(arg: number): void {
    this.asArg[arg] = (this.asArg[arg] ?? 0) + 1;
  }

  /** Adds what other rows found. */
  public add(other: Columns & Outcomes): void {
    this.outcomes.inGrid += other.inGrid;
    this.outcomes.outside += other.outside;
    this.outcomes.undecided += other.undecided;
    this.outcomes.improper += other.improper;
    for (const [bird, uses] of other.asArg.entries()) {
      this.asArg[bird] = (this.asArg[bird] ?? 0) + uses;
    }
    this.products.add({ first: other.madeByFn, second: other.madeByArg });
    this.compositions.add({ first: other.composedOuter, second: other.composedInner });
  }
}
