import { label } from "./bases.ts";
import type { CellResult } from "./census.ts";
import type { Bird } from "./grid.ts";
import { knownBirds } from "./known.ts";
import type { KnownBird } from "./known.ts";
import { trace } from "./reduce.ts";
import type { Budget } from "./reduce.ts";
import { toArrow, toLambda } from "./syntax.ts";
import { isProper, key, leaves, peel } from "./term.ts";

// What the campaign writes about the birds one by one: how a bird is shown, and where the
// census found each known bird.

export interface Described {
  readonly id: number;
  /** The symbol of the bird if it has one, its lambda term in brackets otherwise. */
  readonly bird: string;
  readonly js: string;
  readonly size: number;
}

export const describe = (bird: Bird): Described => ({
  id: bird.id,
  bird: label(bird),
  js: toArrow(bird.term),
  size: bird.size,
});

export const isNamed = (described: Pick<Described, "bird">): boolean =>
  !described.bird.startsWith("[");

export interface KnownRow {
  readonly symbol: string;
  readonly name: string;
  readonly js: string;
  readonly sources: readonly string[];
  /** Was the bird found by the census, in the cell of its normal form? */
  readonly found: boolean;
  readonly note: string;
  readonly normal?: string;
  readonly params?: number;
  readonly leaves?: number;
  readonly sameAs?: readonly string[];
}

const knownRow =
  (budget: Budget) =>
  (cells: readonly CellResult[]) =>
  (bird: KnownBird): KnownRow => {
    const { symbol, name, js, sources, normal } = bird;
    const common = { symbol, name, js, sources };
    if (normal === undefined) {
      const { status } = trace(budget)(bird.term);
      return { ...common, found: false, note: `no normal form: ${status}` };
    }
    if (!isProper(normal)) {
      return { ...common, found: false, note: "not a proper combinator", normal: toLambda(normal) };
    }
    const { params, body } = peel(normal);
    const cell = cells.find((one) => one.params === params && one.leaves === leaves(body));
    return {
      ...common,
      found: cell?.known.includes(symbol) ?? false,
      note: cell === undefined ? "beyond the bounds of the census" : "",
      normal: toLambda(normal),
      params,
      leaves: leaves(body),
      sameAs: knownBirds
        .filter((other) => other.normal !== undefined && key(other.normal) === key(normal))
        .map((other) => other.symbol)
        .filter((other) => other !== symbol),
    };
  };

export const knownReport =
  (budget: Budget) =>
  (cells: readonly CellResult[]): readonly KnownRow[] =>
    knownBirds.map((bird) => knownRow(budget)(cells)(bird));
