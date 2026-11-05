import { label } from "./bases.ts";
import { classify } from "./classify.ts";
import { closure, expression } from "./derive.ts";
import type { Closure, Generator } from "./derive.ts";
import { gridUpTo } from "./grid.ts";
import type { Bird } from "./grid.ts";
import type { Budget } from "./reduce.ts";
import { key } from "./term.ts";
import type { Term } from "./term.ts";
import { addChecked, check, NONE_CHECKED } from "./verify.ts";
import type { Checked } from "./verify.ts";

// The primes: the birds that the strictly smaller birds do not build, by any expression.
// A product X(Y), a composition, the same bird with its arguments in another order: each is
// one expression among the others, so one search covers them all.
//
// The search goes through the birds up to a size: every sub-expression of an expression it
// tries is itself a bird of that grid. Within that limit it is exhaustive when it saturates.

export interface PrimesOptions {
  /** The expressions tried have all their sub-expressions among the birds up to this size. */
  readonly through: number;
  readonly budget: Budget;
}

export interface Prime {
  readonly id: number;
  /** Why no smaller bird builds it, when an invariant proves it. */
  readonly proof?: string;
}

export interface SizeSearch {
  readonly size: number;
  readonly birds: number;
  readonly primes: number;
  /** Did the search try every expression there is to try, within its limit? */
  readonly saturated: boolean;
}

/** How many birds of a size the primes rebuild, within the limit of the search. */
export interface SizeReach {
  readonly size: number;
  readonly birds: number;
  readonly rebuilt: number;
}

export interface Primes {
  readonly through: number;
  readonly primes: readonly Prime[];
  readonly bySize: readonly SizeSearch[];
  /** The cheapest expression found of a bird that is not prime, by its id: in the primes. */
  readonly builtBy: Readonly<Record<string, string>>;
  /** What the primes rebuild, size by size. */
  readonly reach: readonly SizeReach[];
  /** The expressions found, built again and reduced by the step-by-step reducer. */
  readonly checked: Checked;
  /**
   * The size from which every bird is built from smaller ones: the primes below it build
   * S and K, and S and K build every bird.
   */
  readonly ceiling?: { readonly size: number; readonly starling: string; readonly kestrel: string };
}

const STARLING = "LLL((2 0) (1 0))";
const KESTREL = "LL1";
/** No expression is that long: the searches end by saturation. */
const ANY_COST = 1000;

const generator = (bird: Bird): Generator => ({ name: label(bird), term: bird.term });

export const search =
  (options: PrimesOptions) =>
  (job: { readonly base: readonly Bird[]; readonly until: readonly string[] }): Closure => {
    const grid = gridUpTo(options.through);
    return closure({
      base: job.base.map((bird) => generator(bird)),
      budget: options.budget,
      maxCost: ANY_COST,
      maxEntries: Number.POSITIVE_INFINITY,
      until: job.until,
      keep: (term: Term) => grid.get(key(term)) !== undefined,
    });
  };

/**
 * Two invariants are proofs. A product of birds that use all their parameters uses all of
 * its own; a product of birds that repeat none repeats none.
 */
export const proofOf =
  (smaller: readonly Bird[]) =>
  (bird: Bird): string | undefined => {
    const profiles = smaller.map((one) => classify(one.term));
    const profile = classify(bird.term);
    if (smaller.length === 0) {
      return "no smaller bird";
    }
    if (profile.drops && !profiles.some((one) => one.drops)) {
      return "no smaller bird drops an argument";
    }
    return profile.repeats && !profiles.some((one) => one.repeats)
      ? "no smaller bird repeats an argument"
      : undefined;
  };

/** The search of the primes, size after size. */
class Sieve {
  public readonly primes: Bird[] = [];
  public readonly proofs = new Map<number, string>();
  public readonly bySize: SizeSearch[] = [];
  public readonly builtBy: Record<string, string> = {};
  public checked: Checked = NONE_CHECKED;
  private readonly options: PrimesOptions;

  public constructor(options: PrimesOptions) {
    this.options = options;
  }

  /** The expressions of S and K in the primes found so far, if they build both. */
  public get basis(): { readonly starling: string; readonly kestrel: string } | undefined {
    const found = search(this.options)({ base: this.primes, until: [STARLING, KESTREL] });
    return found.get(STARLING) === undefined || found.get(KESTREL) === undefined
      ? undefined
      : { starling: expression(found.get)(STARLING), kestrel: expression(found.get)(KESTREL) };
  }

  /** Every bird the primes rebuild: its expression in the primes, and the count by size. */
  public rebuild(): readonly SizeReach[] {
    const { birds } = gridUpTo(this.options.through);
    const found = search(this.options)({ base: this.primes, until: birds.map((bird) => bird.key) });
    const rebuilt = birds.filter((bird) => found.get(bird.key) !== undefined);
    const composite = rebuilt.filter((one) => !this.primes.includes(one));
    for (const bird of composite) {
      this.builtBy[String(bird.id)] = expression(found.get)(bird.key);
    }
    this.checked = addChecked(this.checked)(check(found.get)(composite.map((bird) => bird.key)));
    return [...new Set(birds.map((bird) => bird.size))].map((size) => ({
      size,
      birds: birds.filter((bird) => bird.size === size).length,
      rebuilt: rebuilt.filter((bird) => bird.size === size).length,
    }));
  }

  /** Sorts the birds of a size: built from smaller birds, or prime. */
  public sift(size: number): void {
    const { birds } = gridUpTo(this.options.through);
    const smaller = birds.filter((bird) => bird.size < size);
    const targets = birds.filter((bird) => bird.size === size);
    const found = search(this.options)({ base: smaller, until: targets.map((bird) => bird.key) });
    const missing = targets.filter((bird) => found.get(bird.key) === undefined);
    const built = targets.filter((one) => found.get(one.key) !== undefined);
    for (const bird of built) {
      this.builtBy[String(bird.id)] = expression(found.get)(bird.key);
    }
    this.checked = addChecked(this.checked)(check(found.get)(built.map((bird) => bird.key)));
    for (const bird of missing) {
      const proof = proofOf(smaller)(bird);
      if (proof !== undefined) {
        this.proofs.set(bird.id, proof);
      }
    }
    this.primes.push(...missing);
    this.bySize.push({
      size,
      birds: targets.length,
      primes: missing.length,
      saturated: found.saturated,
    });
  }
}

const prime =
  (proofs: (id: number) => string | undefined) =>
  (bird: Bird): Prime => {
    const proof = proofs(bird.id);
    return proof === undefined ? { id: bird.id } : { id: bird.id, proof };
  };

/** The primes among the birds up to `through`, and the size from which there are none. */
export const findPrimes = (options: PrimesOptions): Primes => {
  const sieve = new Sieve(options);
  let basis = sieve.basis;
  let size = 2;
  while (basis === undefined && size <= options.through) {
    sieve.sift(size);
    size += 1;
    basis = sieve.basis;
  }
  const reach = sieve.rebuild();
  return {
    through: options.through,
    primes: sieve.primes.map((bird) => prime((id) => sieve.proofs.get(id))(bird)),
    bySize: sieve.bySize,
    builtBy: sieve.builtBy,
    reach,
    checked: sieve.checked,
    ...(basis === undefined ? {} : { ceiling: { size, ...basis } }),
  };
};
