import { Tally } from "./algebra.ts";
import type { Columns, Outcomes, RowsJob } from "./algebra.ts";
import type { BaseScore, BasesJob } from "./bases.ts";
import type { ClosedJob, ClosedResult } from "./beyond.ts";
import type { CellJob, CellResult } from "./census.ts";
import { classify } from "./classify.ts";
import { gridUpTo } from "./grid.ts";
import type { Grid } from "./grid.ts";
import { runJobs } from "./pool.ts";
import { sieves } from "./sieves.ts";
import type { Sieves } from "./sieves.ts";
import type { Budget } from "./reduce.ts";
import { range, sortBy } from "./util.ts";

// The steps of the campaign that run on the worker threads: each builds its jobs, runs
// them, and merges their results in the order of the jobs.

export interface Settings {
  readonly threads: number;
  /** The census: cells up to these numbers of parameters and leaves. */
  readonly params: number;
  readonly leaves: number;
  /** The application table: birds up to this size. */
  readonly tableSize: number;
  /** The bases: sets of birds up to this size, scored on the birds up to `targetSize`. */
  readonly poolSize: number;
  /** The smallest bases: every set of one, two or three birds up to this size. */
  readonly coreSize: number;
  readonly targetSize: number;
  /** Beyond the proper combinators: closed terms up to this size. */
  readonly closedSize: number;
  readonly budget: Budget;
}

export const census = async (settings: Settings): Promise<readonly CellResult[]> => {
  const jobs = range(settings.params).flatMap((params) =>
    range(settings.leaves).map((leaves): CellJob => ({
      kind: "cell",
      params: params + 1,
      leaves: leaves + 1,
    })),
  );
  // The largest cells first: they are the ones worth a thread of their own.
  const largestFirst = sortBy<CellJob>([(job) => -(job.params ** job.leaves)])(jobs);
  const results = await runJobs({ jobs: largestFirst, threads: settings.threads });
  return sortBy<CellResult>([(cell) => cell.params, (cell) => cell.leaves])(results);
};

export interface Table extends Columns, Outcomes, Sieves {
  readonly grid: Grid;
  readonly self: readonly number[];
  readonly image: readonly number[];
  readonly fixes: readonly number[];
  readonly order: readonly number[];
}

const ROWS_PER_JOB = 40;

/** The application table of the birds up to `tableSize`, merged from its rows. */
export const table = async (settings: Settings): Promise<Table> => {
  const grid = gridUpTo(settings.tableSize);
  const total = grid.birds.length;
  const jobs = range(Math.ceil(total / ROWS_PER_JOB)).map((part): RowsJob => ({
    kind: "rows",
    maxSize: settings.tableSize,
    from: part * ROWS_PER_JOB,
    to: Math.min(total, (part + 1) * ROWS_PER_JOB),
    budget: settings.budget,
  }));
  const results = await runJobs({ jobs, threads: settings.threads });
  const tally = new Tally(total);
  for (const result of results) {
    tally.add(result);
  }
  return {
    grid,
    ...tally.columns,
    self: results.flatMap((result) => result.self),
    image: results.flatMap((result) => result.image),
    fixes: results.flatMap((result) => result.fixes),
    order: results.flatMap((result) => result.order),
    ...sieves(settings),
  };
};

const SETS_PER_JOB = 200;

export interface Scoring {
  readonly sets: readonly (readonly number[])[];
  readonly maxCost: number;
  readonly maxEntries: number;
  readonly until?: readonly string[];
  readonly through?: number;
}

interface Slice {
  readonly settings: Settings;
  readonly scoring: Scoring;
  readonly part: number;
}

const basesJob = (slice: Slice): BasesJob => {
  const { settings, scoring, part } = slice;
  const { sets, ...limits } = scoring;
  return {
    kind: "bases",
    poolSize: settings.poolSize,
    targetSize: settings.targetSize,
    budget: settings.budget,
    sets: sets.slice(part * SETS_PER_JOB, (part + 1) * SETS_PER_JOB),
    ...limits,
  };
};

/** Scores sets of birds of the pool, in the order they are given. */
export const scoreSets =
  (settings: Settings) =>
  async (scoring: Scoring): Promise<readonly BaseScore[]> => {
    const jobs = range(Math.ceil(scoring.sets.length / SETS_PER_JOB)).map((part) =>
      basesJob({ settings, scoring, part }),
    );
    const results = await runJobs({ jobs, threads: settings.threads });
    return results.flatMap((result) => result.scores);
  };

/**
 * The pairs of birds of the pool that can be a basis. Two invariants rule the others out,
 * and they are proofs: a product of birds that use all their parameters uses all of its
 * own, so it is never K; a product of birds that repeat none repeats none, so it is never W.
 */
export const eligiblePairs = (poolSize: number): readonly (readonly number[])[] => {
  const profiles = gridUpTo(poolSize).birds.map((bird) => classify(bird.term));
  return [...profiles.entries()].flatMap(([one, first]) =>
    [...profiles.entries()]
      .slice(one + 1)
      .filter(([, second]) => (first.drops || second.drops) && (first.repeats || second.repeats))
      .map(([other]) => [one, other]),
  );
};

const CLOSED_CHUNKS = 64;

/** The closed terms of every size up to `closedSize`, the largest sizes split in chunks. */
export const beyond = (settings: Settings): Promise<readonly ClosedResult[]> => {
  const sizes = range(settings.closedSize - 1).map((rank) => settings.closedSize - rank);
  const jobs = sizes.flatMap((size) => {
    const chunks = size >= settings.closedSize - 2 ? CLOSED_CHUNKS : 1;
    return range(chunks).map((chunk): ClosedJob => ({
      kind: "closed",
      size,
      chunk,
      chunks,
      budget: settings.budget,
    }));
  });
  return runJobs({ jobs, threads: settings.threads });
};
