import { label } from "./bases.ts";
import type { BaseScore } from "./bases.ts";
import { basesReport, SK_KEYS } from "./bricks.ts";
import type { BasesReport } from "./bricks.ts";
import { scoreSets } from "./campaign.ts";
import type { Settings } from "./campaign.ts";
import { classify } from "./classify.ts";
import { gridUpTo } from "./grid.ts";
import type { Bird } from "./grid.ts";
import { toArrow } from "./syntax.ts";
import type { Verdict } from "./verify.ts";
import { worlds } from "./worlds.ts";
import type { World } from "./worlds.ts";

// The smallest bases. A basis is a set of birds that builds every bird; it is minimal when
// no part of it is one. Neither notion needs a measure. Here every set of one, two or three
// birds up to a size is tried: it is a basis when it builds S and K.

export interface MinimalBasis {
  readonly birds: readonly string[];
  readonly definitions: readonly string[];
  /** The expressions of S and of K, and their numbers of birds. */
  readonly proofs: readonly string[];
  readonly costs: readonly number[];
  /** What the step-by-step reducer says of the two expressions. */
  readonly verdicts: readonly Verdict[];
  /**
   * Does the set hold a selector? Without one it builds K only up to eta, as
   * `a => b => c => d => a(c)(d)`: Craig proved that no combination of birds that are
   * not selectors is one.
   */
  readonly selector: boolean;
}

export interface Round {
  /** The number of birds in a set. */
  readonly of: number;
  readonly sets: number;
  /** The sets that hold a smaller basis: bases, but not minimal. */
  readonly withSmallerBasis: number;
  /** Proven not to be bases: no bird drops, none repeats, none groups, or none has 3 parameters. */
  readonly ruledOut: number;
  readonly bases: number;
  /** Neither found nor ruled out: not a basis through the birds of the limit, no proof. */
  readonly notDecided: number;
}

export interface MinimalBases {
  /** The sets take their birds up to this size. */
  readonly size: number;
  readonly birds: number;
  /** The search uses only the normal forms that are birds up to this size. */
  readonly through: number;
  readonly rounds: readonly Round[];
  readonly bases: readonly MinimalBasis[];
}

const LARGEST_SET = 3;
const THROUGH = 11;
const LIMITS = { maxCost: 1000, maxEntries: Number.POSITIVE_INFINITY };

/** Every set of `count` ids taken in increasing order from `from` on. */
export const subsets =
  (ids: readonly number[]) =>
  (count: number): number[][] => {
    if (count === 0) {
      return [[]];
    }
    return [...ids.entries()].flatMap(([rank, id]) =>
      subsets(ids.slice(rank + 1))(count - 1).map((rest) => [id].concat(rest)),
    );
  };

/** A basis of proper combinators needs a bird of three parameters or more (Statman, 1986). */
const LEAST_ORDER = 3;

/**
 * Can the set be a basis? Four proofs say no. Three are Craig's (Curry and Feys, 1958): a
 * proper combinator built from birds that drop no argument drops none; from birds that
 * repeat none, repeats none; from birds with no parentheses in their body, has none. The
 * fourth is Statman's: a basis holds a bird of three parameters or more.
 */
export const isEligible =
  (pool: readonly Bird[]) =>
  (ids: readonly number[]): boolean => {
    const profiles = ids.flatMap((id) => {
      const bird = pool[id];
      return bird === undefined ? [] : [classify(bird.term)];
    });
    return (
      profiles.some((one) => one.drops) &&
      profiles.some((one) => one.repeats) &&
      profiles.some((one) => one.groups) &&
      profiles.some((one) => one.params >= LEAST_ORDER)
    );
  };

/** A selector gives back one of its arguments: `a => b => a`. Its body is one leaf. */
const isSelector = (bird: Bird): boolean => bird.leaves === 1;

const toMinimal =
  (pool: readonly Bird[]) =>
  (score: BaseScore): MinimalBasis[] => {
    const birds = score.ids.flatMap((id) => pool[id] ?? []);
    return score.proofs === undefined
      ? []
      : [
          {
            birds: birds.map((bird) => label(bird)),
            definitions: birds.map((bird) => toArrow(bird.term)),
            proofs: score.proofs,
            costs: score.costs ?? [],
            verdicts: score.verdicts ?? [],
            selector: birds.some((bird) => isSelector(bird)),
          },
        ];
  };

/** The rounds: sets of one bird, then two, then three, without the sets that hold a basis. */
class Rounds {
  public readonly rounds: Round[] = [];
  public readonly found: BaseScore[] = [];
  private readonly settings: Settings;
  private readonly pool: readonly Bird[];

  public constructor(settings: Settings) {
    this.settings = settings;
    this.pool = gridUpTo(settings.coreSize).birds;
  }

  private holdsBasis(ids: readonly number[]): boolean {
    return this.found.some((basis) => basis.ids.every((id) => ids.includes(id)));
  }

  public async run(count: number): Promise<void> {
    const all = subsets(this.pool.map((bird) => bird.id))(count);
    const open = all.filter((ids) => !this.holdsBasis(ids));
    const eligible = open.filter((ids) => isEligible(this.pool)(ids));
    const scores = await scoreSets(this.settings)({
      sets: eligible,
      ...LIMITS,
      until: SK_KEYS,
      through: Math.max(THROUGH, this.settings.coreSize),
    });
    const bases = scores.filter((score) => score.proofs !== undefined);
    this.found.push(...bases);
    this.rounds.push({
      of: count,
      sets: all.length,
      withSmallerBasis: all.length - open.length,
      ruledOut: open.length - eligible.length,
      bases: bases.length,
      notDecided: eligible.length - bases.length,
    });
  }
}

export const minimalBases = async (settings: Settings): Promise<MinimalBases> => {
  const rounds = new Rounds(settings);
  for (let count = 1; count <= LARGEST_SET; count += 1) {
    // One round after the other: a round leaves out the sets that hold a basis already found.
    // oxlint-disable-next-line no-await-in-loop
    await rounds.run(count);
  }
  const pool = gridUpTo(settings.coreSize).birds;
  return {
    size: settings.coreSize,
    birds: pool.length,
    through: Math.max(THROUGH, settings.coreSize),
    rounds: rounds.rounds,
    bases: rounds.found.flatMap((score) => toMinimal(pool)(score)),
  };
};

export interface BasesStep extends BasesReport {
  readonly minimal: MinimalBases;
  /** The linear and the affine worlds, where every set is decided. */
  readonly worlds: readonly World[];
}

/** The worlds are searched up to this number of parameters. */
const WORLD_PARAMS = 4;

/** The step of the campaign about bases: the pairs, then the smallest bases. */
export const basesStep = async (settings: Settings): Promise<BasesStep> => ({
  ...(await basesReport(settings)),
  minimal: await minimalBases(settings),
  worlds: worlds(Math.min(WORLD_PARAMS, settings.params)),
});
