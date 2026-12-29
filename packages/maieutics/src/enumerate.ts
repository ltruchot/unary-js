import { app, lams, occurs, variable } from "./term.ts";
import type { Term } from "./term.ts";

// Every proper combinator with `params` parameters and `leaves` variable occurrences: every
// binary tree of applications with that many leaves, every leaf being one of the parameters.
// There are params^leaves × Catalan(leaves − 1) of them, and `count` checks the enumeration
// against that formula.

export interface Cell {
  readonly params: number;
  readonly leaves: number;
}

/** Catalan(n): the number of binary trees with n + 1 leaves. */
export const catalan = (n: number): number => {
  let value = 1;
  for (let index = 0; index < n; index += 1) {
    value = (value * 2 * (2 * index + 1)) / (index + 2);
  }
  return value;
};

/** The number of proper combinators of a cell, by the formula. */
export const count = (cell: Cell): number => cell.params ** cell.leaves * catalan(cell.leaves - 1);

const memo = new Map<string, readonly Term[]>();

/** Every body with `leaves` leaves over `params` variables, as a list. */
export const bodies = (cell: Cell): readonly Term[] => {
  const id = `${String(cell.params)}/${String(cell.leaves)}`;
  const known = memo.get(id);
  if (known !== undefined) {
    return known;
  }
  const found: Term[] = [];
  if (cell.leaves === 1) {
    for (let index = 0; index < cell.params; index += 1) {
      found.push(variable(index));
    }
  }
  for (let left = 1; left < cell.leaves; left += 1) {
    const fns = bodies({ params: cell.params, leaves: left });
    const args = bodies({ params: cell.params, leaves: cell.leaves - left });
    for (const fn of fns) {
      for (const arg of args) {
        found.push(app(fn)(arg));
      }
    }
  }
  memo.set(id, found);
  return found;
};

/** Is the body `f(last parameter)` with that parameter absent from `f`? Then eta removes it. */
export const isEtaReducible = (body: Term): boolean =>
  body.tag === "app" && body.arg.tag === "var" && body.arg.index === 0 && !occurs(0)(body.fn);

/**
 * Calls `visit` with every body of the cell, without keeping the list of the last level:
 * the largest cells do not fit in memory.
 */
export const forEachBody =
  (cell: Cell) =>
  (visit: (body: Term) => void): void => {
    if (cell.leaves === 1) {
      for (const body of bodies(cell)) {
        visit(body);
      }
      return;
    }
    for (let left = 1; left < cell.leaves; left += 1) {
      const fns = bodies({ params: cell.params, leaves: left });
      const args = bodies({ params: cell.params, leaves: cell.leaves - left });
      for (const fn of fns) {
        for (const arg of args) {
          visit({ tag: "app", fn, arg });
        }
      }
    }
  };

/** The closed term of a body: `params` lambdas around it. */
export const close =
  (params: number) =>
  (body: Term): Term =>
    lams(params)(body);
