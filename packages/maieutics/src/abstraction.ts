import { parseArrow } from "./syntax.ts";
import type { Term } from "./term.ts";

// Bracket abstraction: the proof that S and K are enough. A function body is a variable, a
// thing that does not use the variable, or an application. Removing the variable from each
// of the three cases takes exactly three bricks: I gives the argument back, K ignores it, and
// S hands it to both halves of an application.

type Brick = "I" | "K" | "S";

/** A term with no lambda: bricks, the variables still to remove, and applications. */
type Combinatory =
  | { readonly tag: "app"; readonly fn: Combinatory; readonly arg: Combinatory }
  | { readonly tag: "brick"; readonly brick: Brick }
  | { readonly tag: "var"; readonly index: number };

const brick = (name: Brick): Combinatory => ({ tag: "brick", brick: name });

const call =
  (fn: Combinatory) =>
  (arg: Combinatory): Combinatory => ({ tag: "app", fn, arg });

const uses = (term: Combinatory): boolean => {
  if (term.tag === "app") {
    return uses(term.fn) || uses(term.arg);
  }
  return term.tag === "var" && term.index === 0;
};

/** The same term one lambda higher: it does not use the variable that is removed. */
const lower = (term: Combinatory): Combinatory => {
  if (term.tag === "app") {
    return call(lower(term.fn))(lower(term.arg));
  }
  return term.tag === "var" ? { tag: "var", index: term.index - 1 } : term;
};

/** Removes the innermost variable from a body: the three cases. */
const abstract = (body: Combinatory): Combinatory => {
  if (!uses(body)) {
    return call(brick("K"))(lower(body));
  }
  if (body.tag === "app") {
    return call(call(brick("S"))(abstract(body.fn)))(abstract(body.arg));
  }
  return brick("I");
};

const translate = (term: Term): Combinatory => {
  if (term.tag === "var") {
    return term;
  }
  if (term.tag === "app") {
    return call(translate(term.fn))(translate(term.arg));
  }
  return abstract(translate(term.body));
};

const BRICKS: Readonly<Record<Brick, Term>> = {
  I: parseArrow("a => a"),
  K: parseArrow("a => b => a"),
  S: parseArrow("a => b => c => a(c)(b(c))"),
};

const toTerm = (term: Combinatory): Term => {
  if (term.tag === "brick") {
    return BRICKS[term.brick];
  }
  if (term.tag === "var") {
    throw new Error("A free variable: the term was not closed.");
  }
  return { tag: "app", fn: toTerm(term.fn), arg: toTerm(term.arg) };
};

const write = (term: Combinatory): string => {
  if (term.tag === "brick") {
    return term.brick;
  }
  if (term.tag === "var") {
    return "?";
  }
  const arg = write(term.arg);
  return `${write(term.fn)} ${term.arg.tag === "app" ? `(${arg})` : arg}`;
};

const cost = (term: Combinatory): number =>
  term.tag === "app" ? cost(term.fn) + cost(term.arg) : 1;

export interface Abstraction {
  /** The closed term rebuilt from S, K and I only. */
  readonly term: Term;
  /** Its expression, in the notation of the bird tables. */
  readonly expression: string;
  /** Its number of bricks. */
  readonly cost: number;
}

/** Rewrites a closed lambda term with S, K and I only. */
export const toBricks = (term: Term): Abstraction => {
  const combinatory = translate(term);
  return { term: toTerm(combinatory), expression: write(combinatory), cost: cost(combinatory) };
};
