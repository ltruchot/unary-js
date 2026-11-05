import { OutOfBudget } from "./out-of-budget.ts";
import { app, lam, variable } from "./term.ts";
import type { Term } from "./term.ts";

// A call-by-need Krivine machine: weak head evaluation with closures, then the value read
// back as a term in beta normal form. It stops, with OutOfBudget, after a number of steps.

export interface Budget {
  /** The number of beta steps allowed. */
  readonly steps: number;
  /** The number of nodes allowed in the result. */
  readonly nodes: number;
}

type Thunk = () => Value;

interface Env {
  readonly head: Thunk;
  readonly tail: Env | undefined;
}

interface Closure {
  readonly tag: "closure";
  readonly body: Term;
  readonly env: Env | undefined;
}

interface Neutral {
  readonly tag: "neutral";
  /** The free variable at the head, counted from the outside. */
  readonly level: number;
  readonly spine: readonly Thunk[];
}

type Value = Closure | Neutral;

const lookup =
  (env: Env | undefined) =>
  (index: number): Thunk => {
    let current = env;
    for (let skipped = 0; skipped < index; skipped += 1) {
      current = current?.tail;
    }
    if (current === undefined) {
      throw new Error("A free variable: the term is not closed.");
    }
    return current.head;
  };

export class Machine {
  private steps: number;
  private nodes: number;

  public constructor(budget: Budget) {
    this.steps = budget.steps;
    this.nodes = budget.nodes;
  }

  private delay(term: Term): (env: Env | undefined) => Thunk {
    return (env) => {
      let value: Value | undefined;
      return () => {
        value ??= this.evaluate(term)(env);
        return value;
      };
    };
  }

  private tick(): void {
    this.steps -= 1;
    if (this.steps < 0) {
      throw new OutOfBudget();
    }
  }

  /** Weak head evaluation: an iterative Krivine machine, so a long reduction costs no stack. */
  public evaluate(start: Term): (startEnv?: Env) => Value {
    return (startEnv) => {
      let term = start;
      let env = startEnv;
      const pending: Thunk[] = [];
      for (;;) {
        if (term.tag === "app") {
          pending.push(this.delay(term.arg)(env));
          term = term.fn;
        } else {
          const value: Value =
            term.tag === "lam"
              ? { tag: "closure", body: term.body, env }
              : lookup(env)(term.index)();
          const arg = pending.pop();
          if (arg === undefined) {
            return value;
          }
          if (value.tag === "neutral") {
            pending.push(arg);
            return {
              tag: "neutral",
              level: value.level,
              spine: [...value.spine, ...pending.toReversed()],
            };
          }
          this.tick();
          term = value.body;
          env = { head: arg, tail: value.env };
        }
      }
    };
  }

  private count(): void {
    this.nodes -= 1;
    if (this.nodes < 0) {
      throw new OutOfBudget();
    }
  }

  /** Reads a value back as a term in beta normal form, `depth` lambdas deep. */
  public readback(value: Value): (depth: number) => Term {
    return (depth) => {
      this.count();
      if (value.tag === "closure") {
        const fresh: Value = { tag: "neutral", level: depth, spine: [] };
        const body = this.evaluate(value.body)({ head: () => fresh, tail: value.env });
        return lam(this.readback(body)(depth + 1));
      }
      let term = variable(depth - value.level - 1);
      for (const arg of value.spine) {
        this.count();
        term = app(term)(this.readback(arg())(depth));
      }
      return term;
    };
  }
}
