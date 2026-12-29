import { termOf } from "./derive.ts";
import type { Derivation } from "./derive.ts";
import { normalize, trace } from "./reduce.ts";
import { key } from "./term.ts";
import type { Term } from "./term.ts";

// A second opinion on what the searches find. A search works on normal forms computed by
// the fast reducer, level after level. Here the whole expression of a bird is built again
// from the birds of the base, and reduced step by step by the other reducer.

// The step-by-step reducer keeps every term it met, to see a loop: a small budget only.
const CHECK_BUDGET = { steps: 20_000, nodes: 5000 };

/** What the step-by-step reducer says of an expression. */
export type Verdict = "confirmed" | "confirmed at once" | "refuted" | "unfinished";

/** The budget of the fast reducer on a whole expression, when the step-by-step one gives up. */
const WHOLE_BUDGET = { steps: 2_000_000, nodes: 200_000 };

/**
 * The fast reducer on the whole expression, in one go. A weaker second opinion than the
 * step-by-step reducer: the same machine as the search, but not level by level.
 */
const atOnce =
  (wanted: string) =>
  (term: Term): Verdict => {
    const normal = normalize(WHOLE_BUDGET)(term);
    if (normal === undefined) {
      return "unfinished";
    }
    return key(normal) === wanted ? "confirmed at once" : "refuted";
  };

/** Does the expression found for this key reduce to it, for the step-by-step reducer? */
export const verdictOf =
  (find: (wanted: string) => Derivation | undefined) =>
  (wanted: string): Verdict => {
    const term = termOf(find)(wanted);
    const outcome = trace(CHECK_BUDGET)(term);
    if (outcome.status !== "normal") {
      // A loop would refute it too: the fast reducer found a normal form.
      return outcome.status === "loop" ? "refuted" : atOnce(wanted)(term);
    }
    return key(outcome.term) === wanted ? "confirmed" : "refuted";
  };

/** How many expressions a search found, and what the second reducer says of them. */
export interface Checked {
  readonly found: number;
  readonly confirmed: number;
  /** The second reducer gives another result: a bug in one of the two. */
  readonly refuted: number;
}

export const NONE_CHECKED: Checked = { found: 0, confirmed: 0, refuted: 0 };

export const addChecked =
  (one: Checked) =>
  (other: Checked): Checked => ({
    found: one.found + other.found,
    confirmed: one.confirmed + other.confirmed,
    refuted: one.refuted + other.refuted,
  });

/** Checks the expressions of these keys. */
export const check =
  (find: (wanted: string) => Derivation | undefined) =>
  (keys: readonly string[]): Checked => {
    const verdicts = keys.map((wanted) => verdictOf(find)(wanted));
    return {
      found: keys.length,
      confirmed: verdicts.filter((verdict) => verdict === "confirmed").length,
      refuted: verdicts.filter((verdict) => verdict === "refuted").length,
    };
  };

export const sumChecked = (all: readonly Checked[]): Checked => {
  let total = NONE_CHECKED;
  for (const one of all) {
    total = addChecked(total)(one);
  }
  return total;
};
