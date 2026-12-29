// A lambda term with de Bruijn indices: a variable is the number of lambdas between it and
// the lambda that binds it. Two terms that differ only by the names of their parameters are
// the same value, so alpha equivalence costs nothing.

export interface Variable {
  readonly tag: "var";
  readonly index: number;
}

export interface Lambda {
  readonly tag: "lam";
  readonly body: Term;
}

export interface Application {
  readonly tag: "app";
  readonly fn: Term;
  readonly arg: Term;
}

export type Term = Variable | Lambda | Application;

export const variable = (index: number): Term => ({ tag: "var", index });

export const lam = (body: Term): Term => ({ tag: "lam", body });

export const app =
  (fn: Term) =>
  (arg: Term): Term => ({ tag: "app", fn, arg });

/** Wraps a body in `count` lambdas. */
export const lams =
  (count: number) =>
  (body: Term): Term => {
    let term = body;
    for (let done = 0; done < count; done += 1) {
      term = lam(term);
    }
    return term;
  };

/** Applies a head to its arguments, left to right. */
export const apply =
  (head: Term) =>
  (args: readonly Term[]): Term => {
    let term = head;
    for (const arg of args) {
      term = app(term)(arg);
    }
    return term;
  };

/** The canonical text of a term: equal keys, equal terms. */
export const key = (term: Term): string => {
  if (term.tag === "var") {
    return String(term.index);
  }
  if (term.tag === "lam") {
    return `L${key(term.body)}`;
  }
  return `(${key(term.fn)} ${key(term.arg)})`;
};

/** The number of nodes: variables, lambdas and applications. */
export const size = (term: Term): number => {
  if (term.tag === "var") {
    return 1;
  }
  if (term.tag === "lam") {
    return 1 + size(term.body);
  }
  return 1 + size(term.fn) + size(term.arg);
};

/** Does the variable bound `index` lambdas above occur in the term? */
export const occurs =
  (index: number) =>
  (term: Term): boolean => {
    if (term.tag === "var") {
      return term.index === index;
    }
    if (term.tag === "lam") {
      return occurs(index + 1)(term.body);
    }
    return occurs(index)(term.fn) || occurs(index)(term.arg);
  };

/** A term with no free variable. */
export const isClosed = (term: Term): boolean => {
  const closedUnder =
    (depth: number) =>
    (inner: Term): boolean => {
      if (inner.tag === "var") {
        return inner.index < depth;
      }
      if (inner.tag === "lam") {
        return closedUnder(depth + 1)(inner.body);
      }
      return closedUnder(depth)(inner.fn) && closedUnder(depth)(inner.arg);
    };
  return closedUnder(0)(term);
};

export interface Peeled {
  readonly params: number;
  readonly body: Term;
}

/** Splits `a => b => body` into its number of leading parameters and its body. */
export const peel = (term: Term): Peeled => {
  let params = 0;
  let body = term;
  while (body.tag === "lam") {
    params += 1;
    ({ body } = body);
  }
  return { params, body };
};

const hasLambda = (term: Term): boolean => {
  if (term.tag === "var") {
    return false;
  }
  if (term.tag === "lam") {
    return true;
  }
  return hasLambda(term.fn) || hasLambda(term.arg);
};

/** A proper combinator: parameters, then a body made only of applications of them. */
export const isProper = (term: Term): boolean => {
  const { body } = peel(term);
  return isClosed(term) && !hasLambda(body);
};

/** The number of variable occurrences. */
export const leaves = (term: Term): number => {
  if (term.tag === "var") {
    return 1;
  }
  if (term.tag === "lam") {
    return leaves(term.body);
  }
  return leaves(term.fn) + leaves(term.arg);
};
