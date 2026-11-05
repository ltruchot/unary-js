import { nameOf } from "./known.ts";
import { etaReduce } from "./reduce.ts";
import { app, lams, peel, variable } from "./term.ts";
import type { Term } from "./term.ts";
import { range } from "./util.ts";

// A bird in disguise: the same body with its parameters taken in another order. The dove is
// `f(x)(g(y))` taking f, x, g, y; real code often takes f, g, x, y. Same bird, reordered.

/** Above this number of parameters the orders are not tried: there are too many. */
const MAX_PARAMS = 7;

const before =
  (first: number) =>
  (rest: readonly number[]): readonly number[] => [first, ...rest];

const orders = (items: readonly number[]): readonly (readonly number[])[] =>
  items.length <= 1
    ? [items]
    : items.flatMap((item) =>
        orders(items.filter((other) => other !== item)).map((rest) => before(item)(rest)),
      );

/** The body with the parameter at each position replaced by the one `order` gives. */
const reorder =
  (order: readonly number[]) =>
  (body: Term): Term => {
    if (body.tag === "var") {
      const position = order.length - 1 - body.index;
      return variable(order.length - 1 - (order[position] ?? position));
    }
    return body.tag === "app" ? app(reorder(order)(body.fn))(reorder(order)(body.arg)) : body;
  };

/** The known birds a proper combinator becomes when its parameters are taken in another order. */
export const reorderedNames = (term: Term): readonly string[] => {
  const { params, body } = peel(term);
  if (params > MAX_PARAMS) {
    return [];
  }
  const names = orders(range(params)).flatMap((order) => {
    const name = nameOf(etaReduce(lams(params)(reorder(order)(body))));
    return name === undefined ? [] : [name];
  });
  return [...new Set(names)];
};
