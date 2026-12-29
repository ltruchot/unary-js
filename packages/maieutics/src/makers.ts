import { OUTSIDE } from "./codes.ts";

export interface Factors {
  readonly product: number;
  readonly fn: number;
  readonly arg: number;
}

/** For every bird, the best pair of strictly smaller birds found so far that gives it. */
export class Makers {
  public readonly first: number[];
  public readonly second: number[];

  public constructor(total: number) {
    this.first = Array.from({ length: total }, () => OUTSIDE);
    this.second = Array.from({ length: total }, () => OUTSIDE);
  }

  /** Keeps, for a bird, the factors whose larger one comes first in the order of the grid. */
  public keep(factors: Factors): void {
    const keptFn = this.first[factors.product] ?? OUTSIDE;
    const keptArg = this.second[factors.product] ?? OUTSIDE;
    const worst = Math.max(factors.fn, factors.arg);
    const keptWorst = Math.max(keptFn, keptArg);
    if (keptFn === OUTSIDE || worst < keptWorst || (worst === keptWorst && factors.fn < keptFn)) {
      this.first[factors.product] = factors.fn;
      this.second[factors.product] = factors.arg;
    }
  }

  /** Adds the pairs other rows kept. */
  public add(other: {
    readonly first: readonly number[];
    readonly second: readonly number[];
  }): void {
    for (const [product, fn] of other.first.entries()) {
      if (fn !== OUTSIDE) {
        this.keep({ product, fn, arg: other.second[product] ?? OUTSIDE });
      }
    }
  }
}
