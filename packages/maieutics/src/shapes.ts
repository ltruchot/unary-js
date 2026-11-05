import { gridUpTo } from "./grid.ts";
import type { Bird } from "./grid.ts";
import { nameOf } from "./known.ts";
import { etaReduce } from "./reduce.ts";
import { app, key, lams, peel, variable } from "./term.ts";
import type { Term } from "./term.ts";

// The shape of a bird: the bird with its parameters put in the order they are first used.
// Two birds of the same shape differ only by the order of their arguments: `a => b => b(a)`
// has the shape of `a => b => a(b)`, which is the identity.

/** The parameters of a body in the order they first appear, the first parameter being 0. */
const firstUses =
  (params: number) =>
  (body: Term): readonly number[] => {
    const seen = new Set<number>();
    const visit = (term: Term): void => {
      if (term.tag === "var") {
        seen.add(params - 1 - term.index);
      } else if (term.tag === "app") {
        visit(term.fn);
        visit(term.arg);
      }
    };
    visit(body);
    return [...seen];
  };

const rename =
  (indexOf: (index: number) => number) =>
  (body: Term): Term => {
    if (body.tag === "var") {
      return variable(indexOf(body.index));
    }
    if (body.tag === "lam") {
      throw new Error("Not a proper combinator: a lambda in the body.");
    }
    return app(rename(indexOf)(body.fn))(rename(indexOf)(body.arg));
  };

/** The shape of a proper combinator, in beta-eta normal form: it may be a smaller bird. */
export const shapeOf = (term: Term): Term => {
  const { params, body } = peel(term);
  const firsts = firstUses(params)(body);
  // The parameters that are not used keep no trace of their order: they go last.
  const reordered = rename((index) => params - 1 - firsts.indexOf(params - 1 - index))(body);
  return etaReduce(lams(params)(reordered));
};

export interface Shapes {
  /** The bird that stands for the shape of this one: itself, or the bird it reorders. */
  readonly standsFor: (bird: Bird) => Bird;
}

const named = (bird: Bird): boolean => nameOf(bird.term) !== undefined;

/** The bird that stands for a shape: the shape itself, unless only another member has a name. */
const chosen =
  (shape: Bird | undefined) =>
  (members: readonly Bird[]): Bird | undefined =>
    shape !== undefined && named(shape) ? shape : (members.find((bird) => named(bird)) ?? shape);

const known = new Map<number, Shapes>();

/** The shapes of the birds of a grid. */
export const shapesUpTo = (maxSize: number): Shapes => {
  const cached = known.get(maxSize);
  if (cached !== undefined) {
    return cached;
  }
  const grid = gridUpTo(maxSize);
  const members = new Map<string, Bird[]>();
  for (const bird of grid.birds) {
    const shape = key(shapeOf(bird.term));
    members.set(shape, [...(members.get(shape) ?? []), bird]);
  }
  const chosenFor = new Map<string, Bird>();
  for (const [shape, birds] of members) {
    const bird = chosen(grid.get(shape))(birds);
    if (bird !== undefined) {
      chosenFor.set(shape, bird);
    }
  }
  const shapes: Shapes = {
    standsFor: (bird) => chosenFor.get(key(shapeOf(bird.term))) ?? bird,
  };
  known.set(maxSize, shapes);
  return shapes;
};
