import { closure, expression } from "./derive.ts";
import type { Derivation, Generator } from "./derive.ts";
import { gridUpTo } from "./grid.ts";
import type { Bird } from "./grid.ts";
import { nameOf } from "./known.ts";
import type { Budget } from "./reduce.ts";
import { toLambda } from "./syntax.ts";
import { key } from "./term.ts";
import type { Term } from "./term.ts";
import { verdictOf } from "./verify.ts";
import type { Verdict } from "./verify.ts";

// How much of the grid a small set of birds rebuilds, and whether it rebuilds given birds.

/** A bird as it is written in an expression: its symbol, or its lambda term in brackets. */
export const label = (bird: Pick<Bird, "term">): string =>
  nameOf(bird.term) ?? `[${toLambda(bird.term)}]`;

export interface BasesJob {
  readonly kind: "bases";
  /** The grid the sets take their birds from, and the ids of each set in it. */
  readonly poolSize: number;
  readonly sets: readonly (readonly number[])[];
  /** The grid whose birds are counted as rebuilt. */
  readonly targetSize: number;
  readonly maxCost: number;
  readonly maxEntries: number;
  readonly budget: Budget;
  /** Keys to derive: the search of a set stops once it has them all. */
  readonly until?: readonly string[];
  /** When given, the search uses only the normal forms that are birds up to this size. */
  readonly through?: number;
}

export interface BaseScore {
  readonly ids: readonly number[];
  /** The birds of the target grid the set rebuilds. */
  readonly covered: number;
  /** The total cost of their cheapest expressions. */
  readonly costSum: number;
  /** The expressions of the `until` keys, when all of them are derived. */
  readonly proofs?: readonly string[];
  /** Their numbers of birds, and what the step-by-step reducer says of each of them. */
  readonly costs?: readonly number[];
  readonly verdicts?: readonly Verdict[];
}

export interface BasesResult {
  readonly kind: "bases";
  readonly scores: readonly BaseScore[];
}

const generators =
  (pool: readonly Bird[]) =>
  (ids: readonly number[]): readonly Generator[] =>
    ids.flatMap((id) => {
      const bird = pool[id];
      return bird === undefined ? [] : [{ name: label(bird), term: bird.term }];
    });

/** Keeps the normal forms that are birds up to a size. */
const keeper = (through: number): ((term: Term) => boolean) => {
  const grid = gridUpTo(through);
  return (term) => grid.get(key(term)) !== undefined;
};

const proof =
  (get: (wanted: string) => Derivation | undefined) =>
  (wanted: readonly string[]): Pick<BaseScore, "costs" | "proofs" | "verdicts"> => ({
    proofs: wanted.map((one) => expression(get)(one)),
    costs: wanted.map((one) => get(one)?.cost ?? 0),
    verdicts: wanted.map((one) => verdictOf(get)(one)),
  });

const score =
  (job: BasesJob) =>
  (ids: readonly number[]): BaseScore => {
    const targets = gridUpTo(job.targetSize);
    const { table, get } = closure({
      base: generators(gridUpTo(job.poolSize).birds)(ids),
      maxCost: job.maxCost,
      maxEntries: job.maxEntries,
      budget: job.budget,
      ...(job.until === undefined ? {} : { until: job.until }),
      ...(job.through === undefined ? {} : { keep: keeper(job.through) }),
    });
    let covered = 0;
    let costSum = 0;
    for (const [text, derivation] of table) {
      if (targets.get(text) !== undefined) {
        covered += 1;
        costSum += derivation.cost;
      }
    }
    const wanted = job.until ?? [];
    const isProven = job.until?.every((one) => table.has(one)) ?? false;
    return { ids, covered, costSum, ...(isProven ? proof(get)(wanted) : {}) };
  };

export const runBases = (job: BasesJob): BasesResult => ({
  kind: "bases",
  scores: job.sets.map((ids) => score(job)(ids)),
});
