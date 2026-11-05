import { app, key, leaves, peel, variable } from "./term.ts";
import type { Term } from "./term.ts";
import { range, sortBy } from "./util.ts";

// What a proper combinator does to its arguments. There are four effects, and each has its
// elementary bird: B groups (parentheses), C reorders, K drops, W repeats.

export interface Profile {
  readonly params: number;
  readonly leaves: number;
  /** How many times each parameter is used, first parameter first. */
  readonly uses: readonly number[];
  /** B: an argument is itself an application. */
  readonly groups: boolean;
  /** C: the parameters do not first appear in the order they are given. */
  readonly reorders: boolean;
  /** K: a parameter is not used. */
  readonly drops: boolean;
  /** W: a parameter is used more than once. */
  readonly repeats: boolean;
  /** The effects as letters among B, C, K and W; `I` when there is none. */
  readonly signature: string;
  /** The body with its variables renamed in order of first appearance. */
  readonly pattern: string;
}

/** The parameters of a body, left to right, the first parameter being 0. */
const sequence =
  (params: number) =>
  (body: Term): readonly number[] => {
    if (body.tag === "var") {
      return [params - 1 - body.index];
    }
    if (body.tag === "lam") {
      throw new Error("Not a proper combinator: a lambda in the body.");
    }
    return [...sequence(params)(body.fn), ...sequence(params)(body.arg)];
  };

const hasGroup = (body: Term): boolean =>
  body.tag === "app" && (body.arg.tag === "app" || hasGroup(body.fn) || hasGroup(body.arg));

const rename =
  (rankOf: (index: number) => number) =>
  (body: Term): Term => {
    if (body.tag === "var") {
      return variable(rankOf(body.index));
    }
    if (body.tag === "lam") {
      return body;
    }
    return app(rename(rankOf)(body.fn))(rename(rankOf)(body.arg));
  };

/** Are these distinct values in increasing order? */
const isIncreasing = (values: readonly number[]): boolean =>
  sortBy<number>([(value) => value])(values).join(" ") === values.join(" ");

const EFFECTS = ["B", "C", "K", "W"] as const;

/** The profile of a closed proper combinator. */
export const classify = (term: Term): Profile => {
  const { params, body } = peel(term);
  const order = sequence(params)(body);
  const firsts = [...new Set(order)];
  const uses = range(params).map((param) => order.filter((used) => used === param).length);
  const effects = {
    B: hasGroup(body),
    C: !isIncreasing(firsts),
    K: uses.includes(0),
    W: uses.some((used) => used > 1),
  };
  const letters = EFFECTS.filter((letter) => effects[letter]).join("");
  return {
    params,
    leaves: leaves(body),
    uses,
    groups: effects.B,
    reorders: effects.C,
    drops: effects.K,
    repeats: effects.W,
    signature: letters === "" ? "I" : letters,
    pattern: key(rename((index) => firsts.indexOf(params - 1 - index))(body)),
  };
};
