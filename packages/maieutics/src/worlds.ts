import { classify } from "./classify.ts";
import { bodies, close, isEtaReducible } from "./enumerate.ts";
import { isAffineBasis, isLinearBasis } from "./exact.ts";
import { toArrow } from "./syntax.ts";
import type { Term } from "./term.ts";
import { range } from "./util.ts";

// Two worlds where nothing is left undecided. The linear birds use each parameter once, the
// affine birds at most once, and for both Broda and Damas give an exact test of "this set is
// a basis of its world" (`exact.ts`). Here every set of one, two or three birds of a world
// is put to the test.

export interface WorldRound {
  /** The number of birds in a set. */
  readonly of: number;
  readonly sets: number;
  /** The sets that hold a smaller basis: bases, but not minimal. */
  readonly withSmallerBasis: number;
  /** The minimal bases. Every other set is proven not to be a basis. */
  readonly bases: number;
}

export interface World {
  readonly name: "affine" | "linear";
  /** The birds of the world with at most this number of parameters. */
  readonly maxParams: number;
  readonly birds: number;
  readonly rounds: readonly WorldRound[];
  /** The minimal bases, as arrow functions, the smallest sets first. */
  readonly bases: readonly (readonly string[])[];
}

interface Law {
  readonly name: World["name"];
  /** Does a bird that uses its parameters this many times belong to the world? */
  readonly allows: (uses: readonly number[]) => boolean;
  readonly isBasis: (birds: readonly Term[]) => boolean;
}

const LAWS: readonly Law[] = [
  {
    name: "linear",
    allows: (uses) => uses.every((used) => used === 1),
    isBasis: isLinearBasis,
  },
  {
    name: "affine",
    allows: (uses) => uses.every((used) => used <= 1),
    isBasis: isAffineBasis,
  },
];

/** The birds of a world with at most `maxParams` parameters. */
export const birdsOf =
  (law: Pick<Law, "allows">) =>
  (maxParams: number): readonly Term[] =>
    range(maxParams).flatMap((rank) =>
      // An affine bird has no more leaves than parameters.
      range(rank + 1).flatMap((leaf) =>
        bodies({ params: rank + 1, leaves: leaf + 1 })
          .filter((body) => !isEtaReducible(body))
          .map((body) => close(rank + 1)(body))
          .filter((term) => law.allows(classify(term).uses)),
      ),
    );

const LARGEST_SET = 3;

/** The sets of a world, smallest first, sorted: basis, holds a basis, or neither. */
class Sorting {
  public readonly found: (readonly number[])[] = [];
  public readonly rounds: WorldRound[] = [];
  private readonly pool: readonly Term[];
  private readonly isBasis: Law["isBasis"];
  private counts = { sets: 0, withSmallerBasis: 0, bases: 0 };

  public constructor(options: {
    readonly pool: readonly Term[];
    readonly isBasis: Law["isBasis"];
  }) {
    this.pool = options.pool;
    this.isBasis = options.isBasis;
  }

  private holdsBasis(ranks: readonly number[]): boolean {
    return this.found.some((basis) => basis.every((rank) => ranks.includes(rank)));
  }

  private judge(ranks: readonly number[]): void {
    this.counts.sets += 1;
    if (this.holdsBasis(ranks)) {
      this.counts.withSmallerBasis += 1;
    } else if (this.isBasis(ranks.flatMap((rank) => this.pool[rank] ?? []))) {
      this.counts.bases += 1;
      this.found.push(ranks);
    }
  }

  /** Every set of `size` birds that extends `ranks` with later birds. */
  private extend(set: { readonly ranks: readonly number[]; readonly size: number }): void {
    if (set.ranks.length === set.size) {
      this.judge(set.ranks);
      return;
    }
    for (let rank = (set.ranks.at(-1) ?? -1) + 1; rank < this.pool.length; rank += 1) {
      this.extend({ ranks: [...set.ranks, rank], size: set.size });
    }
  }

  public round(size: number): void {
    this.counts = { sets: 0, withSmallerBasis: 0, bases: 0 };
    this.extend({ ranks: [], size });
    this.rounds.push({ of: size, ...this.counts });
  }
}

const world =
  (maxParams: number) =>
  (law: Law): World => {
    const pool = birdsOf(law)(maxParams);
    const sorting = new Sorting({ pool, isBasis: law.isBasis });
    for (let size = 1; size <= LARGEST_SET; size += 1) {
      sorting.round(size);
    }
    return {
      name: law.name,
      maxParams,
      birds: pool.length,
      rounds: sorting.rounds,
      bases: sorting.found.map((ranks) =>
        ranks.flatMap((rank) => {
          const term = pool[rank];
          return term === undefined ? [] : [toArrow(term)];
        }),
      ),
    };
  };

/** The linear world and the affine world, up to a number of parameters. */
export const worlds = (maxParams: number): readonly World[] =>
  LAWS.map((law) => world(maxParams)(law));
