import type { Bird } from "./grid.ts";
import { gridUpTo } from "./grid.ts";
import { proofOf, search } from "./primes.ts";
import type { Prime, PrimesOptions } from "./primes.ts";
import { check, sumChecked } from "./verify.ts";
import type { Checked } from "./verify.ts";

// The atoms: a notion of "not built from simpler birds" that does not depend on a measure.
//
// A bird has two coordinates: its number of parameters and its number of leaves. A bird is
// below another when it has no more of either, and fewer of one. This order is partial, and
// every measure that grows with both coordinates agrees with it. So a bird built from the
// birds below it is composite whatever the measure; the others are the atoms. A bird that
// is prime for one such measure is an atom.

export interface AtomsOptions extends PrimesOptions {
  /** The cells searched: those of the birds up to this size. */
  readonly upTo: number;
}

export interface CellSearch {
  readonly params: number;
  readonly leaves: number;
  readonly birds: number;
  readonly atoms: number;
  /** Did the search try every expression there is to try, within its limit? */
  readonly saturated: boolean;
}

export interface Atoms {
  readonly through: number;
  readonly upTo: number;
  readonly cells: readonly CellSearch[];
  readonly atoms: readonly Prime[];
  /** The expressions found, built again and reduced by the step-by-step reducer. */
  readonly checked: Checked;
}

const isBelow =
  (above: Pick<Bird, "leaves" | "params">) =>
  (bird: Bird): boolean =>
    bird.params <= above.params &&
    bird.leaves <= above.leaves &&
    (bird.params < above.params || bird.leaves < above.leaves);

interface Sifted {
  readonly cell: CellSearch;
  readonly atoms: readonly Prime[];
  readonly checked: Checked;
}

const atom =
  (below: readonly Bird[]) =>
  (bird: Bird): Prime => {
    const proof = proofOf(below)(bird);
    return proof === undefined ? { id: bird.id } : { id: bird.id, proof };
  };

const sift =
  (options: AtomsOptions) =>
  (cell: Pick<Bird, "leaves" | "params">): Sifted => {
    const { birds } = gridUpTo(options.through);
    const targets = birds.filter(
      (bird) => bird.params === cell.params && bird.leaves === cell.leaves,
    );
    const below = birds.filter((bird) => isBelow(cell)(bird));
    const found = search(options)({ base: below, until: targets.map((bird) => bird.key) });
    const missing = targets.filter((bird) => found.get(bird.key) === undefined);
    return {
      cell: { ...cell, birds: targets.length, atoms: missing.length, saturated: found.saturated },
      atoms: missing.map((bird) => atom(below)(bird)),
      checked: check(found.get)(
        targets.filter((bird) => !missing.includes(bird)).map((bird) => bird.key),
      ),
    };
  };

/** The atoms among the birds up to `upTo`, cell by cell. */
export const findAtoms = (options: AtomsOptions): Atoms => {
  const cells = new Map(
    gridUpTo(options.upTo).birds.map((bird) => [
      `${String(bird.params)} ${String(bird.leaves)}`,
      { params: bird.params, leaves: bird.leaves },
    ]),
  );
  const sifted = [...cells.values()].map((cell) => sift(options)(cell));
  return {
    through: options.through,
    upTo: options.upTo,
    cells: sifted.map((one) => one.cell),
    atoms: sifted.flatMap((one) => one.atoms),
    checked: sumChecked(sifted.map((one) => one.checked)),
  };
};
