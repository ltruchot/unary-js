import { describe } from "./analysis.ts";
import type { Described } from "./analysis.ts";
import type { ClosedResult } from "./beyond.ts";
import type { Table } from "./campaign.ts";
import { classify } from "./classify.ts";
import { fromIdentity, isGrowing } from "./families.ts";
import { gridUpTo } from "./grid.ts";
import type { Bird } from "./grid.ts";
import type { Budget } from "./reduce.ts";
import { toLambda } from "./syntax.ts";
import { madeBy } from "./table-report.ts";
import { sortBy, sum } from "./util.ts";

// What the campaign writes about the families, the closed terms, and the birds one by one.

export interface Family {
  readonly maker: Described;
  readonly members: readonly string[];
}

const FAMILY_LENGTH = 5;

/** The families that look infinite: the makers whose family from the identity keeps growing. */
export const familiesReport =
  (budget: Budget) =>
  (poolSize: number): readonly Family[] =>
    gridUpTo(poolSize).birds.flatMap((maker) => {
      const growth = fromIdentity(budget)(FAMILY_LENGTH)(maker.term);
      return isGrowing(growth)
        ? [{ maker: describe(maker), members: growth.members.map((member) => toLambda(member)) }]
        : [];
    });

export interface BeyondRow {
  readonly size: number;
  readonly terms: number;
  readonly loop: number;
  readonly undecided: number;
  /** The distinct normal forms of the closed terms up to this size. */
  readonly properNormals: number;
  readonly otherNormals: number;
  readonly loops: readonly string[];
  readonly undecideds: readonly string[];
  readonly known: readonly string[];
}

const SAMPLES = 5;

export const beyondReport = (closed: readonly ClosedResult[]): readonly BeyondRow[] => {
  const proper = new Set<string>();
  const other = new Set<string>();
  const sizes = sortBy<number>([(one) => one])([...new Set(closed.map((part) => part.size))]);
  return sizes.map((one) => {
    const parts = closed.filter((part) => part.size === one);
    for (const text of parts.flatMap((part) => part.properNormals)) {
      proper.add(text);
    }
    for (const text of parts.flatMap((part) => part.otherNormals)) {
      other.add(text);
    }
    return {
      size: one,
      terms: sum(parts.map((part) => part.terms)),
      loop: sum(parts.map((part) => part.loop)),
      undecided: sum(parts.map((part) => part.undecided)),
      properNormals: proper.size,
      otherNormals: other.size,
      loops: parts.flatMap((part) => part.loops).slice(0, SAMPLES),
      undecideds: parts.flatMap((part) => part.undecideds).slice(0, SAMPLES),
      known: parts.flatMap((part) => part.known),
    };
  });
};

export interface BirdRow extends Described {
  readonly signature: string;
  readonly madeBy: string;
  /** The number of known birds of the cheapest expression, when it is at most 3. */
  readonly aviaryCost?: number;
  readonly image: number;
  readonly asArgument: number;
  /** How many more small birds S and K rebuild when this bird is added to them. */
  readonly boost: number;
}

export interface BirdMeasures {
  readonly products: Table;
  readonly aviaryCost: (bird: Bird) => number | undefined;
  readonly boost: (bird: Bird) => number;
}

export const birdRow =
  (measures: BirdMeasures) =>
  (bird: Bird): BirdRow => {
    const cost = measures.aviaryCost(bird);
    return {
      ...describe(bird),
      signature: classify(bird.term).signature,
      madeBy: madeBy(measures.products)(bird.id),
      ...(cost === undefined ? {} : { aviaryCost: cost }),
      image: measures.products.image[bird.id] ?? 0,
      asArgument: measures.products.asArg[bird.id] ?? 0,
      boost: measures.boost(bird),
    };
  };
