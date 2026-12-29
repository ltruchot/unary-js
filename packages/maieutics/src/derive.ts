import { normalize } from "./reduce.ts";
import type { Budget } from "./reduce.ts";
import { key } from "./term.ts";
import type { Term } from "./term.ts";

// What a set of birds can build. An expression is a tree of applications of the birds of a
// base; its cost is its number of birds. The closure keeps, for every normal form reached,
// one cheapest expression. It works level by level on normal forms, not on trees: two
// expressions with the same normal form behave the same inside any larger one.
//
// The limit of the method: an expression is only explored when each of its sub-expressions
// has a normal form within the budget. So a term found is proven derivable, with its
// expression; a term not found is only "not found within these limits".

export interface Generator {
  readonly name: string;
  readonly term: Term;
}

export interface Derivation {
  readonly term: Term;
  readonly cost: number;
  /** The name of the generator, at cost 1. */
  readonly name?: string;
  /** The keys of the two halves of the application, above cost 1. */
  readonly fn?: string;
  readonly arg?: string;
}

export interface ClosureOptions {
  readonly base: readonly Generator[];
  /** The largest cost explored. */
  readonly maxCost: number;
  readonly budget: Budget;
  /** Stops when the table holds this many normal forms. */
  readonly maxEntries: number;
  /** Stops as soon as all of these keys are derived. */
  readonly until?: readonly string[];
  /** Keeps only the normal forms that pass: the others are not used in larger expressions. */
  readonly keep?: (term: Term) => boolean;
}

export interface Closure {
  readonly table: ReadonlyMap<string, Derivation>;
  /** The derivation of a key, if the base reaches it. */
  readonly get: (wanted: string) => Derivation | undefined;
  /** The applications whose normal form was not found within the budget. */
  readonly undecided: number;
  /** True when `maxEntries` stopped the search before `maxCost`. */
  readonly truncated: boolean;
  /**
   * True when the search ended because larger expressions give nothing new: the table then
   * holds every normal form the base reaches through the normal forms it keeps.
   */
  readonly saturated: boolean;
}

const isDone =
  (options: ClosureOptions) =>
  (derived: (wanted: string) => boolean) =>
  (entries: number): boolean =>
    entries >= options.maxEntries || (options.until?.every((wanted) => derived(wanted)) ?? false);

interface Level {
  readonly cost: number;
  /** The cost of the function half of the applications tried. */
  readonly left: number;
}

class Search {
  public readonly table = new Map<string, Derivation>();
  public undecided = 0;
  private readonly levels: string[][] = [[]];
  private readonly options: ClosureOptions;

  public constructor(options: ClosureOptions) {
    this.options = options;
    const first: string[] = [];
    for (const generator of options.base) {
      const term = normalize(options.budget)(generator.term);
      if (term !== undefined && !this.table.has(key(term))) {
        this.table.set(key(term), { term, cost: 1, name: generator.name });
        first.push(key(term));
      }
    }
    this.levels.push(first);
  }

  public get isDone(): boolean {
    return isDone(this.options)((wanted) => this.table.has(wanted))(this.table.size);
  }

  public open(): void {
    this.levels.push([]);
  }

  /** Did this cost give a new normal form? */
  public gave(cost: number): boolean {
    return (this.levels[cost]?.length ?? 0) > 0;
  }

  /** Every application of a normal form of cost `left` to one of cost `cost − left`. */
  public apply(level: Level): void {
    const normal = normalize(this.options.budget);
    for (const fn of this.levels[level.left] ?? []) {
      const fnTerm = this.table.get(fn)?.term;
      for (const arg of this.levels[level.cost - level.left] ?? []) {
        const argTerm = this.table.get(arg)?.term;
        const term =
          fnTerm === undefined || argTerm === undefined
            ? undefined
            : normal({ tag: "app", fn: fnTerm, arg: argTerm });
        if (term === undefined) {
          this.undecided += 1;
        } else if (!this.table.has(key(term)) && (this.options.keep?.(term) ?? true)) {
          this.table.set(key(term), { term, cost: level.cost, fn, arg });
          this.levels[level.cost]?.push(key(term));
        }
      }
    }
  }
}

/** Every normal form the base reaches with at most `maxCost` birds. */
export const closure = (options: ClosureOptions): Closure => {
  const search = new Search(options);
  // An expression of cost n is made of two cheaper ones: when the costs last + 1 to 2 × last
  // give nothing new, no larger cost will.
  let last = 1;
  let cost = 2;
  while (cost <= options.maxCost && cost <= 2 * last && !search.isDone) {
    search.open();
    for (let left = 1; left < cost && !search.isDone; left += 1) {
      search.apply({ cost, left });
    }
    last = search.gave(cost) ? cost : last;
    cost += 1;
  }
  return {
    table: search.table,
    get: (wanted) => search.table.get(wanted),
    undecided: search.undecided,
    truncated: search.table.size >= options.maxEntries,
    saturated: cost > 2 * last,
  };
};

/** The expression of a derived key, in the notation of the bird tables: `B (B W) (B B C)`. */
export const expression =
  (find: (wanted: string) => Derivation | undefined) =>
  (wanted: string): string => {
    const derivation = find(wanted);
    if (derivation === undefined) {
      throw new Error(`Not derived: ${wanted}`);
    }
    if (derivation.fn === undefined || derivation.arg === undefined) {
      return derivation.name ?? "?";
    }
    const arg = expression(find)(derivation.arg);
    const isCompound = find(derivation.arg)?.fn !== undefined;
    return `${expression(find)(derivation.fn)} ${isCompound ? `(${arg})` : arg}`;
  };

/** The expression of a derived key as a term: the birds of the base applied, not reduced. */
export const termOf =
  (find: (wanted: string) => Derivation | undefined) =>
  (wanted: string): Term => {
    const derivation = find(wanted);
    if (derivation === undefined) {
      throw new Error(`Not derived: ${wanted}`);
    }
    return derivation.fn === undefined || derivation.arg === undefined
      ? derivation.term
      : { tag: "app", fn: termOf(find)(derivation.fn), arg: termOf(find)(derivation.arg) };
  };
