import { knownBirds } from "../src/known.ts";
import type { KnownBird } from "../src/known.ts";
import { DEFAULT_BUDGET, normalize, trace } from "../src/reduce.ts";
import { parseArrow, toArrow } from "../src/syntax.ts";
import { key } from "../src/term.ts";
import type { Term } from "../src/term.ts";

// What several test files need: a bird by its symbol, and results as plain text, so that
// a test compares strings and has no branch of its own.

export const budget = { steps: 300, nodes: 60 };

export const bird = (symbol: string): KnownBird => {
  const found = knownBirds.find((known) => known.symbol === symbol);
  if (found === undefined) {
    throw new Error(`No bird ${symbol}`);
  }
  return found;
};

/** The key of the normal form of a known bird. */
export const keyOf = (symbol: string): string => key(bird(symbol).normal ?? bird(symbol).term);

/** The normal form of a term in arrow notation, or `none`. */
export const normalText = (term: Term): string => {
  const normal = normalize(DEFAULT_BUDGET)(term);
  return normal === undefined ? "none" : toArrow(normal);
};

/** How the step-by-step reducer ends on a term: its normal form in arrow notation, or its status. */
export const traceText = (term: Term): string => {
  const outcome = trace({ steps: 500, nodes: 500 })(term);
  return outcome.status === "normal" ? toArrow(outcome.term) : outcome.status;
};

export const arrow = (js: string): string => normalText(parseArrow(js));
