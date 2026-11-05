import { bodies, close, isEtaReducible } from "./enumerate.ts";
import { key } from "./term.ts";
import type { Term } from "./term.ts";
import { sortBy } from "./util.ts";

// The birds, in one fixed order: every proper combinator in beta-eta normal form up to a
// size, smallest first. The size of a bird is its number of nodes: params + 2 × leaves − 1.

export interface Bird {
  /** The rank of the bird in the order: size, then parameters, then key. */
  readonly id: number;
  readonly term: Term;
  readonly key: string;
  readonly size: number;
  readonly params: number;
  readonly leaves: number;
}

export interface Grid {
  readonly maxSize: number;
  readonly birds: readonly Bird[];
  /** The bird with this key, if it is in the grid. */
  readonly get: (text: string) => Bird | undefined;
}

const sizeOf =
  (params: number) =>
  (leaves: number): number =>
    params + 2 * leaves - 1;

type Unranked = Omit<Bird, "id">;

const cellBirds =
  (params: number) =>
  (leaves: number): Unranked[] =>
    bodies({ params, leaves })
      .filter((body) => !isEtaReducible(body))
      .map((body) => {
        const term = close(params)(body);
        return { term, key: key(term), size: sizeOf(params)(leaves), params, leaves };
      });

const rank = ([id, bird]: readonly [number, Unranked]): Bird => ({ ...bird, id });

const grids = new Map<number, Grid>();

/** Every bird of at most `maxSize` nodes. */
export const gridUpTo = (maxSize: number): Grid => {
  const known = grids.get(maxSize);
  if (known !== undefined) {
    return known;
  }
  const found: Unranked[] = [];
  for (let params = 1; sizeOf(params)(1) <= maxSize; params += 1) {
    for (let leaves = 1; sizeOf(params)(leaves) <= maxSize; leaves += 1) {
      found.push(...cellBirds(params)(leaves));
    }
  }
  const ordered = sortBy<Unranked>([
    (bird) => bird.size,
    (bird) => bird.params,
    (bird) => bird.key,
  ]);
  const birds = [...ordered(found).entries()].map((entry) => rank(entry));
  const byKey = new Map(birds.map((bird) => [bird.key, bird]));
  const grid: Grid = { maxSize, birds, get: (text) => byKey.get(text) };
  grids.set(maxSize, grid);
  return grid;
};
