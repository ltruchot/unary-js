import { Machine } from "./machine.ts";
import type { Budget } from "./machine.ts";
import { OutOfBudget } from "./out-of-budget.ts";
import { app, key, lam, occurs, size, variable } from "./term.ts";
import type { Term } from "./term.ts";

// Two reducers that must agree. `normalize` is the fast one: a call-by-need Krivine machine
// that reads the result back as a term. `trace` is the slow one: one leftmost-outermost beta
// step at a time, which lets it see a term come back (a proven loop, like Ω).

export type { Budget } from "./machine.ts";

export const DEFAULT_BUDGET: Budget = { steps: 2000, nodes: 200 };

const shift =
  (cutoff: number) =>
  (term: Term): Term => {
    if (term.tag === "var") {
      return term.index > cutoff ? variable(term.index - 1) : term;
    }
    if (term.tag === "lam") {
      return lam(shift(cutoff + 1)(term.body));
    }
    return app(shift(cutoff)(term.fn))(shift(cutoff)(term.arg));
  };

/** Eta reduction to its fixed point: `a => f(a)` is `f` when `a` is not in `f`. */
export const etaReduce = (term: Term): Term => {
  if (term.tag === "var") {
    return term;
  }
  if (term.tag === "app") {
    return app(etaReduce(term.fn))(etaReduce(term.arg));
  }
  const body = etaReduce(term.body);
  if (body.tag === "app" && body.arg.tag === "var" && body.arg.index === 0 && !occurs(0)(body.fn)) {
    return shift(0)(body.fn);
  }
  return lam(body);
};

/** The beta-eta normal form of a closed term, or `undefined` when the budget runs out. */
export const normalize =
  (budget: Budget) =>
  (term: Term): Term | undefined => {
    const machine = new Machine(budget);
    try {
      return etaReduce(machine.readback(machine.evaluate(term)())(0));
    } catch (error) {
      if (error instanceof OutOfBudget || error instanceof RangeError) {
        return undefined;
      }
      throw error;
    }
  };

const lift =
  (cutoff: number) =>
  (term: Term): Term => {
    if (term.tag === "var") {
      return term.index >= cutoff ? variable(term.index + 1) : term;
    }
    if (term.tag === "lam") {
      return lam(lift(cutoff + 1)(term.body));
    }
    return app(lift(cutoff)(term.fn))(lift(cutoff)(term.arg));
  };

interface Substitution {
  readonly index: number;
  readonly value: Term;
}

const substitute =
  (substitution: Substitution) =>
  (term: Term): Term => {
    const { index, value } = substitution;
    if (term.tag === "var") {
      if (term.index === index) {
        return value;
      }
      return term.index > index ? variable(term.index - 1) : term;
    }
    if (term.tag === "lam") {
      return lam(substitute({ index: index + 1, value: lift(0)(value) })(term.body));
    }
    return app(substitute(substitution)(term.fn))(substitute(substitution)(term.arg));
  };

/** One leftmost-outermost beta step, or `undefined` when the term is in beta normal form. */
export const step = (term: Term): Term | undefined => {
  if (term.tag === "var") {
    return undefined;
  }
  if (term.tag === "lam") {
    const body = step(term.body);
    return body === undefined ? undefined : lam(body);
  }
  if (term.fn.tag === "lam") {
    return substitute({ index: 0, value: term.arg })(term.fn.body);
  }
  const fn = step(term.fn);
  if (fn !== undefined) {
    return app(fn)(term.arg);
  }
  const arg = step(term.arg);
  return arg === undefined ? undefined : app(term.fn)(arg);
};

export type Outcome =
  | { readonly status: "normal"; readonly term: Term; readonly steps: number }
  /** The reduction came back to a term it had already produced: it never ends. */
  | { readonly status: "loop"; readonly steps: number }
  /** Not decided within the budget. */
  | { readonly status: "budget" };

/** Reduces step by step, and says how it ended. */
export const trace =
  (budget: Budget) =>
  (start: Term): Outcome => {
    const seen = new Set<string>();
    let term = start;
    for (let steps = 0; steps <= budget.steps; steps += 1) {
      const text = key(term);
      if (seen.has(text)) {
        return { status: "loop", steps };
      }
      if (size(term) > budget.nodes) {
        return { status: "budget" };
      }
      seen.add(text);
      const next = step(term);
      if (next === undefined) {
        return { status: "normal", term: etaReduce(term), steps };
      }
      term = next;
    }
    return { status: "budget" };
  };
