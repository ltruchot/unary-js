import { toBricks } from "./abstraction.ts";
import { OUTSIDE } from "./algebra.ts";
import { label } from "./bases.ts";
import type { BaseScore } from "./bases.ts";
import { eligiblePairs, scoreSets } from "./campaign.ts";
import type { Settings } from "./campaign.ts";
import { closure } from "./derive.ts";
import { gridUpTo } from "./grid.ts";
import type { Grid } from "./grid.ts";
import { knownBirds } from "./known.ts";
import type { KnownBird } from "./known.ts";
import { normalize } from "./reduce.ts";
import { key } from "./term.ts";
import { sortBy, sum } from "./util.ts";

// The step of the campaign about bases: S and K by bracket abstraction, then the pairs of
// birds, scored on what they rebuild and, for the best ones, proven to rebuild S and K.

const bird = (symbol: string): KnownBird => {
  const found = knownBirds.find((known) => known.symbol === symbol);
  if (found === undefined) {
    throw new Error(`No known bird ${symbol}`);
  }
  return found;
};

/** S and K, as terms and as keys. */
export const SK: readonly KnownBird[] = [bird("S"), bird("K")];
export const SK_KEYS: readonly string[] = SK.map((known) => key(known.term));

/** The ids of S and K in a grid. */
export const skIds = (grid: Grid): readonly number[] =>
  SK_KEYS.map((text) => grid.get(text)?.id ?? OUTSIDE);

export interface BricksReport {
  readonly birds: number;
  /** The birds bracket abstraction rebuilds from S, K and I: all of them, or it is a bug. */
  readonly rebuilt: number;
  /** The birds whose cheapest S-K expression was found, and the two costs for those. */
  readonly withShortest: number;
  readonly abstractionCost: number;
  readonly shortestCost: number;
  readonly explored: { readonly maxCost: number; readonly normalForms: number };
}

const SHORTEST = { maxCost: 11, maxEntries: 400_000 };
const REBUILD = { steps: 5000, nodes: 500 };

export const bricksReport = (settings: Settings): BricksReport => {
  const pool = gridUpTo(settings.poolSize);
  const { table } = closure({
    base: SK.map((known) => ({ name: known.symbol, term: known.term })),
    budget: settings.budget,
    ...SHORTEST,
  });
  const rows = pool.birds.map((one) => {
    const bricks = toBricks(one.term);
    const rebuilt = normalize(REBUILD)(bricks.term);
    return {
      ok: rebuilt !== undefined && key(rebuilt) === one.key,
      abstraction: bricks.cost,
      shortest: table.get(one.key)?.cost,
    };
  });
  const shortened = rows.filter((row) => row.shortest !== undefined);
  return {
    birds: rows.length,
    rebuilt: rows.filter((row) => row.ok).length,
    withShortest: shortened.length,
    abstractionCost: sum(shortened.map((row) => row.abstraction)),
    shortestCost: sum(shortened.map((row) => row.shortest ?? 0)),
    explored: { maxCost: SHORTEST.maxCost, normalForms: table.size },
  };
};

export interface Basis {
  readonly birds: readonly string[];
  readonly sizes: readonly number[];
  /** The expressions of S and of K in the birds of the basis. */
  readonly proofs: readonly string[];
}

export interface BasesReport {
  readonly poolSize: number;
  readonly birds: number;
  readonly pairs: number;
  /** The pairs with no bird that drops, or none that repeats: proven not to be a basis. */
  readonly ruledOut: number;
  readonly scoring: { readonly maxCost: number; readonly targets: number };
  /** The rank of {S, K} among the pairs, by the number of small birds rebuilt. */
  readonly rankOfSK: number;
  readonly best: readonly { readonly birds: readonly string[]; readonly covered: number }[];
  /** How many of the best pairs went through the proof, and its limits. */
  readonly proofsTried: number;
  readonly proofLimits: { readonly maxCost: number; readonly maxEntries: number };
  readonly bases: readonly Basis[];
  /** The single birds proven to be a basis: every bird of the pool was tried. */
  readonly singleBases: readonly Basis[];
  readonly bricks: BricksReport;
}

const SCORING = { maxCost: 6, maxEntries: 4000 };
const PROOF = { maxCost: 10, maxEntries: 30_000 };
const PROOFS_TRIED = 6000;
const LISTED = 40;

const names =
  (pool: Grid) =>
  (ids: readonly number[]): readonly string[] =>
    ids.flatMap((id) => {
      const one = pool.birds[id];
      return one === undefined ? [] : [label(one)];
    });

const toBasis =
  (pool: Grid) =>
  (score: BaseScore): readonly Basis[] =>
    score.proofs === undefined
      ? []
      : [
          {
            birds: names(pool)(score.ids),
            sizes: score.ids.map((id) => pool.birds[id]?.size ?? 0),
            proofs: score.proofs,
          },
        ];

export const basesReport = async (settings: Settings): Promise<BasesReport> => {
  const pool = gridUpTo(settings.poolSize);
  const pairs = eligiblePairs(settings.poolSize);
  const total = (pool.birds.length * (pool.birds.length - 1)) / 2;
  const score = scoreSets(settings);
  const scored = await score({ sets: pairs, ...SCORING });
  const ranked = sortBy<BaseScore>([(one) => -one.covered, (one) => one.costSum])(scored);
  const sk = skIds(pool);
  const [proven, singles] = await Promise.all([
    score({ sets: ranked.slice(0, PROOFS_TRIED).map((one) => one.ids), ...PROOF, until: SK_KEYS }),
    score({ sets: pool.birds.map((one) => [one.id]), ...PROOF, until: SK_KEYS }),
  ]);
  return {
    poolSize: settings.poolSize,
    birds: pool.birds.length,
    pairs: total,
    ruledOut: total - pairs.length,
    scoring: { maxCost: SCORING.maxCost, targets: gridUpTo(settings.targetSize).birds.length },
    rankOfSK: ranked.findIndex((one) => one.ids.every((id) => sk.includes(id))) + 1,
    best: ranked
      .slice(0, LISTED)
      .map((one) => ({ birds: names(pool)(one.ids), covered: one.covered })),
    proofsTried: Math.min(PROOFS_TRIED, ranked.length),
    proofLimits: PROOF,
    bases: proven.flatMap((one) => toBasis(pool)(one)),
    singleBases: singles.flatMap((one) => toBasis(pool)(one)),
    bricks: bricksReport(settings),
  };
};
