import { knownBirds } from "./known.ts";
import { trace } from "./reduce.ts";
import type { Budget } from "./reduce.ts";
import { toArrow } from "./syntax.ts";
import { app, isProper, key, lam, variable } from "./term.ts";
import type { Term } from "./term.ts";

// Beyond the proper combinators: every closed lambda term of a size, lambdas allowed
// anywhere. Each is reduced step by step, and ends in one of three boxes: a normal form, a
// proven loop, or "not decided within the budget". The third box cannot be emptied in
// general: whether a term has a normal form is undecidable.

interface Shape {
  readonly size: number;
  /** The number of lambdas around the term: its variables are below it. */
  readonly depth: number;
}

const memo = new Map<string, readonly Term[]>();

const termsOf = (shape: Shape): readonly Term[] => {
  const id = `${String(shape.size)}/${String(shape.depth)}`;
  const known = memo.get(id);
  if (known !== undefined) {
    return known;
  }
  const found: Term[] = [];
  if (shape.size === 1) {
    for (let index = 0; index < shape.depth; index += 1) {
      found.push(variable(index));
    }
  } else {
    const bodies = termsOf({ size: shape.size - 1, depth: shape.depth + 1 });
    found.push(...bodies.map((body) => lam(body)));
    for (let left = 1; left <= shape.size - 2; left += 1) {
      const args = termsOf({ size: shape.size - 1 - left, depth: shape.depth });
      for (const fn of termsOf({ size: left, depth: shape.depth })) {
        found.push(...args.map((arg) => app(fn)(arg)));
      }
    }
  }
  memo.set(id, found);
  return found;
};

/** Every closed lambda term with exactly `size` nodes. */
export const closedTerms = (size: number): readonly Term[] => termsOf({ size, depth: 0 });

export interface ClosedJob {
  readonly kind: "closed";
  readonly size: number;
  /** The job takes the terms whose rank is `chunk` modulo `chunks`. */
  readonly chunk: number;
  readonly chunks: number;
  readonly budget: Budget;
}

export interface ClosedResult {
  readonly kind: "closed";
  readonly size: number;
  readonly terms: number;
  readonly loop: number;
  readonly undecided: number;
  /** The distinct normal forms reached, split in proper combinators and the others. */
  readonly properNormals: readonly string[];
  readonly otherNormals: readonly string[];
  /** The first terms of each of the two boxes without a normal form, in arrow notation. */
  readonly loops: readonly string[];
  readonly undecideds: readonly string[];
  /** The known birds without a normal form that are terms of this size. */
  readonly known: readonly string[];
}

const SAMPLES = 5;

const withoutNormal = new Map(
  knownBirds
    .filter((bird) => bird.normal === undefined)
    .map((bird) => [key(bird.term), bird.symbol]),
);

export const runClosed = (job: ClosedJob): ClosedResult => {
  const proper = new Set<string>();
  const other = new Set<string>();
  const loops: string[] = [];
  const undecideds: string[] = [];
  const known: string[] = [];
  const mine = [...closedTerms(job.size).entries()]
    .filter(([rank]) => rank % job.chunks === job.chunk)
    .map(([, term]) => term);
  for (const term of mine) {
    const outcome = trace(job.budget)(term);
    const symbol = withoutNormal.get(key(term));
    if (symbol !== undefined) {
      known.push(symbol);
    }
    if (outcome.status === "normal") {
      (isProper(outcome.term) ? proper : other).add(key(outcome.term));
    } else {
      (outcome.status === "loop" ? loops : undecideds).push(toArrow(term));
    }
  }
  return {
    kind: "closed",
    size: job.size,
    terms: mine.length,
    loop: loops.length,
    undecided: undecideds.length,
    properNormals: [...proper],
    otherNormals: [...other],
    loops: loops.slice(0, SAMPLES),
    undecideds: undecideds.slice(0, SAMPLES),
    known,
  };
};
