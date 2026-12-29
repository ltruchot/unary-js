import { gridUpTo } from "./grid.ts";
import type { Bird, Grid } from "./grid.ts";
import { normalize } from "./reduce.ts";
import type { Budget } from "./reduce.ts";
import { IMPROPER, OUTSIDE, Tally, UNDECIDED } from "./tally.ts";
import type { Columns, Outcomes } from "./tally.ts";
import { isProper, key } from "./term.ts";
import type { Term } from "./term.ts";

// The application table of the birds: what X(Y) is, for every pair of the grid. It is their
// multiplication table, and the place to look for properties nobody asked for.

export { IMPROPER, OUTSIDE, Tally, UNDECIDED } from "./tally.ts";
export type { Columns, Outcomes } from "./tally.ts";

/** The id of the bird a normal form is, or the reason it has none. */
export const idOf =
  (grid: Grid) =>
  (term: Term | undefined): number => {
    if (term === undefined) {
      return UNDECIDED;
    }
    const bird = grid.get(key(term));
    if (bird !== undefined) {
      return bird.id;
    }
    return isProper(term) ? OUTSIDE : IMPROPER;
  };

export interface RowsJob {
  readonly kind: "rows";
  readonly maxSize: number;
  /** The rows computed: the birds `from` (included) to `to` (excluded), as the function. */
  readonly from: number;
  readonly to: number;
  readonly budget: Budget;
}

export interface RowsResult extends Columns, Outcomes {
  readonly kind: "rows";
  readonly from: number;
  /** Per row: X(X). */
  readonly self: readonly number[];
  /** Per row: how many distinct birds of the grid X(Y) is. */
  readonly image: readonly number[];
  /** Per row: how many Y give X(Y) = Y. */
  readonly fixes: readonly number[];
  /** Per row: the smallest m such that X composed m times with itself is I; 0 if none ≤ 6. */
  readonly order: readonly number[];
}

const MAX_ORDER = 6;

/** X composed with itself: the smallest power that is the identity, or 0. */
const orderOf =
  (budget: Budget) =>
  (term: Term): number => {
    let body: Term = { tag: "var", index: 0 };
    for (let power = 1; power <= MAX_ORDER; power += 1) {
      body = { tag: "app", fn: term, arg: body };
      const composed = normalize(budget)({ tag: "lam", body });
      if (composed === undefined) {
        return 0;
      }
      if (key(composed) === "L0") {
        return power;
      }
    }
    return 0;
  };

interface Row {
  readonly self: number;
  readonly image: number;
  readonly fixes: number;
  readonly order: number;
}

/** The rows of a job: the products of some birds with every bird of the grid. */
class Rows {
  public readonly tally: Tally;
  private readonly grid: Grid;
  private readonly budget: Budget;

  public constructor(job: RowsJob) {
    this.grid = gridUpTo(job.maxSize);
    this.budget = job.budget;
    this.tally = new Tally(this.grid.birds.length);
  }

  /** Records `v => X(Y(v))` when it is a bird larger than both X and Y. */
  private compose(pair: { readonly fn: Bird; readonly arg: Bird }): void {
    const { fn, arg } = pair;
    const inner: Term = { tag: "app", fn: arg.term, arg: { tag: "var", index: 0 } };
    const composed = normalize(this.budget)({
      tag: "lam",
      body: { tag: "app", fn: fn.term, arg: inner },
    });
    const made = this.grid.birds[idOf(this.grid)(composed)];
    if (made !== undefined && fn.size < made.size && arg.size < made.size) {
      this.tally.compositions.keep({ product: made.id, fn: fn.id, arg: arg.id });
    }
  }

  public row(fn: Bird): Row {
    const normal = normalize(this.budget);
    const image = new Set<number>();
    let self = UNDECIDED;
    let fixes = 0;
    for (const arg of this.grid.birds) {
      const product = idOf(this.grid)(normal({ tag: "app", fn: fn.term, arg: arg.term }));
      this.tally.count(product);
      self = arg.id === fn.id ? product : self;
      const made = this.grid.birds[product];
      if (made !== undefined) {
        image.add(product);
        this.tally.usedAsArg(arg.id);
        fixes += product === arg.id ? 1 : 0;
        if (fn.size < made.size && arg.size < made.size) {
          this.tally.products.keep({ product, fn: fn.id, arg: arg.id });
        }
      }
      this.compose({ fn, arg });
    }
    return { self, image: image.size, fixes, order: orderOf(this.budget)(fn.term) };
  }
}

/** Computes some rows of the application table, and keeps only what the campaign reads. */
export const runRows = (job: RowsJob): RowsResult => {
  const rows = new Rows(job);
  const done = gridUpTo(job.maxSize)
    .birds.slice(job.from, job.to)
    .map((fn) => rows.row(fn));
  return {
    kind: "rows",
    from: job.from,
    ...rows.tally.columns,
    self: done.map((row) => row.self),
    image: done.map((row) => row.image),
    fixes: done.map((row) => row.fixes),
    order: done.map((row) => row.order),
  };
};
