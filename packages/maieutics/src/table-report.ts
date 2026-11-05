import { OUTSIDE } from "./algebra.ts";
import type { Outcomes } from "./algebra.ts";
import { describe, isNamed } from "./analysis.ts";
import type { Described } from "./analysis.ts";
import { label } from "./bases.ts";
import type { Table } from "./campaign.ts";
import { classify } from "./classify.ts";
import type { Bird } from "./grid.ts";
import type { Atoms } from "./atoms.ts";
import type { Prime, Primes } from "./primes.ts";
import { shapesUpTo } from "./shapes.ts";
import { sortBy, tally } from "./util.ts";

// What the campaign writes about the application table: the primes, who makes whom, and
// the birds that stand out in it.

const pairOf =
  (products: Table) =>
  (columns: readonly (readonly number[])[]) =>
  (id: number): readonly Bird[] => {
    const [first, second] = columns.map((column) => products.grid.birds[column[id] ?? OUTSIDE]);
    return first === undefined || second === undefined ? [] : [first, second];
  };

/** The factors of a bird: the two strictly smaller birds whose product it is, if any. */
export const factorsOf = (products: Table): ((id: number) => readonly Bird[]) =>
  pairOf(products)([products.madeByFn, products.madeByArg]);

/** The two strictly smaller birds whose composition `v => X(Y(v))` it is, if any. */
export const composedOf = (products: Table): ((id: number) => readonly Bird[]) =>
  pairOf(products)([products.composedOuter, products.composedInner]);

/** The bird whose arguments this one reorders, if it is not the one that stands for its shape. */
export const reorders =
  (products: Table) =>
  (id: number): Bird | undefined => {
    const bird = products.grid.birds[id];
    const shape =
      bird === undefined ? undefined : shapesUpTo(products.grid.maxSize).standsFor(bird);
    return shape?.id === id ? undefined : shape;
  };

const isPrime =
  (products: Table) =>
  (id: number): boolean =>
    products.primes.primes.some((prime) => prime.id === id);

/**
 * How a bird is made: `prime`, or its cheapest expression in the primes. Where the search
 * of the primes did not reach it: `X (Y)`, else `X ∘ Y`, else `X reordered`.
 */
export const madeBy =
  (products: Table) =>
  (id: number): string => {
    if (isPrime(products)(id)) {
      return "prime";
    }
    const [fn, arg] = factorsOf(products)(id);
    const [outer, inner] = composedOf(products)(id);
    const shape = reorders(products)(id);
    const known = [
      products.primes.builtBy[String(id)],
      fn === undefined || arg === undefined ? undefined : `${label(fn)} (${label(arg)})`,
      outer === undefined || inner === undefined ? undefined : `${label(outer)} ∘ ${label(inner)}`,
      shape === undefined ? undefined : `${label(shape)} reordered`,
    ];
    return known.find((text) => text !== undefined) ?? "smaller birds";
  };

export interface Scored extends Described {
  readonly score: number;
}

const TOP = 30;

const scored =
  (score: (bird: Bird) => number) =>
  (bird: Bird): Scored => ({ ...describe(bird), score: score(bird) });

const top =
  (products: Table) =>
  (score: (bird: Bird) => number): readonly Scored[] =>
    sortBy<Bird>([(bird) => -score(bird), (bird) => bird.id])(products.grid.birds)
      .slice(0, TOP)
      .map((bird) => scored(score)(bird));

export interface Made extends Described {
  readonly madeBy: string;
}

const made =
  (products: Table) =>
  (bird: Bird): Made => ({ ...describe(bird), madeBy: madeBy(products)(bird.id) });

export interface PrimeRow extends Described {
  /** Why no smaller bird builds it, when an invariant proves it. */
  readonly proof?: string;
  /** The bird whose arguments it reorders, if it does not stand for its shape. */
  readonly reorders?: string;
}

export interface TableReport {
  readonly maxSize: number;
  readonly birds: number;
  readonly products: Outcomes;
  /** The search of the primes: size after size, until the primes build S and K. */
  readonly sieve: Pick<Primes, "bySize" | "ceiling" | "checked" | "reach" | "through">;
  /** The primes: the birds that smaller birds do not build. */
  readonly primes: readonly PrimeRow[];
  /** The atoms: the search cell by cell, then the atoms that are not primes. */
  readonly atoms: Pick<Atoms, "cells" | "checked" | "through" | "upTo"> & {
    readonly total: number;
    readonly notPrime: readonly PrimeRow[];
  };
  /** The primes, by what they do to their arguments. */
  readonly primeEffects: Readonly<Record<string, number>>;
  /** The composite birds, by the bird that is the function of their product. */
  readonly makers: readonly Scored[];
  readonly named: readonly Made[];
  readonly idempotent: readonly Described[];
  readonly orders: readonly { readonly order: number; readonly birds: readonly Described[] }[];
  readonly widestImage: readonly Scored[];
  readonly mostUsedAsArgument: readonly Scored[];
  readonly mostFixedPoints: readonly Scored[];
}

const ORDERS = [2, 3, 4, 5, 6];

const standouts = (
  products: Table,
): Pick<
  TableReport,
  "idempotent" | "mostFixedPoints" | "mostUsedAsArgument" | "orders" | "widestImage"
> => {
  const { birds } = products.grid;
  return {
    idempotent: birds
      .filter((bird) => products.self[bird.id] === bird.id)
      .map((bird) => describe(bird)),
    orders: ORDERS.map((order) => ({
      order,
      birds: birds
        .filter((bird) => products.order[bird.id] === order)
        .map((bird) => describe(bird)),
    })),
    widestImage: top(products)((bird) => products.image[bird.id] ?? 0),
    mostUsedAsArgument: top(products)((bird) => products.asArg[bird.id] ?? 0),
    mostFixedPoints: top(products)((bird) => products.fixes[bird.id] ?? 0),
  };
};

const primeRow =
  (products: Table) =>
  (prime: Prime): PrimeRow[] => {
    const bird = products.grid.birds[prime.id];
    const shape = reorders(products)(prime.id);
    return bird === undefined
      ? []
      : [
          {
            ...describe(bird),
            ...(prime.proof === undefined ? {} : { proof: prime.proof }),
            ...(shape === undefined ? {} : { reorders: label(shape) }),
          },
        ];
  };

export const tableReport = (products: Table): TableReport => {
  const { birds } = products.grid;
  const { bySize, ceiling, checked, reach, through, primes } = products.primes;
  const { atoms } = products;
  const makerCounts = tally((bird: Bird) => String(products.madeByFn[bird.id]))(
    birds.filter((bird) => products.madeByFn[bird.id] !== OUTSIDE),
  );
  const { improper, inGrid, outside, undecided } = products;
  return {
    maxSize: products.grid.maxSize,
    birds: birds.length,
    products: { improper, inGrid, outside, undecided },
    sieve: { bySize, checked, reach, through, ...(ceiling === undefined ? {} : { ceiling }) },
    primes: primes.flatMap((prime) => primeRow(products)(prime)),
    atoms: {
      cells: atoms.cells,
      checked: atoms.checked,
      through: atoms.through,
      upTo: atoms.upTo,
      total: atoms.atoms.length,
      notPrime: atoms.atoms
        .filter((atom) => !isPrime(products)(atom.id))
        .flatMap((atom) => primeRow(products)(atom)),
    },
    primeEffects: tally((bird: Bird) => classify(bird.term).signature)(
      birds.filter((bird) => isPrime(products)(bird.id)),
    ),
    makers: top(products)((bird) => makerCounts[String(bird.id)] ?? 0),
    named: birds.map((bird) => made(products)(bird)).filter((bird) => isNamed(bird)),
    ...standouts(products),
  };
};
