import { normalize } from "./reduce.ts";
import type { Budget } from "./reduce.ts";
import { isProper, key, size } from "./term.ts";
import type { Term } from "./term.ts";

// A family is what one bird grows from another: X, G(X), G(G(X)), and so on. Grown from the
// identity by the successor bird, it is the numbers: `a => b => a(b)`, `a => b => a(a(b))`…

const IDENTITY: Term = { tag: "lam", body: { tag: "var", index: 0 } };

export interface Growth {
  /** The terms after the seed: G(seed), G(G(seed))… while they are new proper combinators. */
  readonly members: readonly Term[];
  /** Why the family stops: the limit, a term seen before, a lambda in a body, the budget. */
  readonly end: "cycle" | "improper" | "limit" | "undecided";
}

export interface Growing {
  readonly maker: Term;
  readonly seed: Term;
  readonly budget: Budget;
  /** The number of members to grow at most. */
  readonly limit: number;
}

/** Grows a family from a seed by applying the maker again and again. */
export const grow = (growing: Growing): Growth => {
  const members: Term[] = [];
  const seen = new Set([key(growing.seed)]);
  let last = growing.seed;
  while (members.length < growing.limit) {
    const next = normalize(growing.budget)({ tag: "app", fn: growing.maker, arg: last });
    if (next === undefined) {
      return { members, end: "undecided" };
    }
    if (!isProper(next)) {
      return { members, end: "improper" };
    }
    if (seen.has(key(next))) {
      return { members, end: "cycle" };
    }
    seen.add(key(next));
    members.push(next);
    last = next;
  }
  return { members, end: "limit" };
};

/** Grows the family of a maker from the identity. */
export const fromIdentity =
  (budget: Budget) =>
  (limit: number) =>
  (maker: Term): Growth =>
    grow({ maker, seed: IDENTITY, budget, limit });

/** A family whose members get larger at every step: it looks infinite. */
export const isGrowing = (growth: Growth): boolean =>
  growth.end === "limit" &&
  [...growth.members.slice(1).entries()].every(
    ([rank, member]) => size(growth.members[rank] ?? member) < size(member),
  );
