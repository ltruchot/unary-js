import { app, lam, variable } from "./term.ts";
import type { Term } from "./term.ts";

// Two notations for the same terms: JavaScript arrow functions (`a => b => a(b)`), which
// run as they are written, and the lambda notation of the bird tables (`λab.ab`).

const NAMES = "abcdefghijklmnopqrstuvwxyz";

const nameOf = (binder: number): string => NAMES[binder] ?? `v${String(binder)}`;

const variableName =
  (depth: number) =>
  (index: number): string =>
    index < depth ? nameOf(depth - 1 - index) : `free${String(index - depth)}`;

const arrowAt =
  (depth: number) =>
  (term: Term): string => {
    if (term.tag === "var") {
      return variableName(depth)(term.index);
    }
    if (term.tag === "lam") {
      return `${nameOf(depth)} => ${arrowAt(depth + 1)(term.body)}`;
    }
    const fn = arrowAt(depth)(term.fn);
    const callee = term.fn.tag === "lam" ? `(${fn})` : fn;
    return `${callee}(${arrowAt(depth)(term.arg)})`;
  };

/** The term as curried JavaScript arrow functions. */
export const toArrow = (term: Term): string => arrowAt(0)(term);

const lambdaAt =
  (depth: number) =>
  (term: Term): string => {
    if (term.tag === "var") {
      return variableName(depth)(term.index);
    }
    if (term.tag === "lam") {
      let names = "";
      let inner: Term = term;
      let level = depth;
      while (inner.tag === "lam") {
        names += nameOf(level);
        level += 1;
        inner = inner.body;
      }
      return `λ${names}.${lambdaAt(level)(inner)}`;
    }
    const fn = lambdaAt(depth)(term.fn);
    const arg = lambdaAt(depth)(term.arg);
    const left = term.fn.tag === "lam" ? `(${fn})` : fn;
    return term.arg.tag === "var" ? `${left}${arg}` : `${left}(${arg})`;
  };

/** The term in lambda notation, parameters grouped: `λabc.ac(bc)`. */
export const toLambda = (term: Term): string => lambdaAt(0)(term);

const TOKEN = /=>|[()]|[^\s()=>]+/gu;

const tokenize = (text: string): readonly string[] => {
  const tokens = text.match(TOKEN) ?? [];
  if (tokens.join("") !== text.replaceAll(/\s+/gu, "")) {
    throw new Error(`Cannot read: ${text}`);
  }
  return tokens;
};

const isName = (token: string | undefined): token is string =>
  token !== undefined && token !== "(" && token !== ")" && token !== "=>";

/** The term of a name that is not a parameter, if it has one. */
type Definitions = (name: string) => Term | undefined;

interface Grammar {
  readonly definitions: Definitions;
  /** Juxtaposition (`B (B W) C`) when true, calls (`B(B(W))(C)`) when false. */
  readonly juxtaposed: boolean;
}

/** A recursive descent parser over the tokens of one text. */
class Parser {
  private position = 0;
  private readonly tokens: readonly string[];
  private readonly grammar: Grammar;
  private readonly text: string;

  public constructor(options: { readonly grammar: Grammar; readonly text: string }) {
    this.grammar = options.grammar;
    this.text = options.text;
    this.tokens = tokenize(options.text);
  }

  private fail(problem: string): never {
    throw new Error(`${problem} at token ${String(this.position)} of: ${this.text}`);
  }

  private expect(token: string): void {
    if (this.tokens[this.position] !== token) {
      this.fail(`Expected ${token}`);
    }
    this.position += 1;
  }

  private named(scope: readonly string[]): (name: string) => Term {
    return (name) => {
      const index = scope.indexOf(name);
      const known = index === -1 ? this.grammar.definitions(name) : variable(index);
      return known ?? this.fail(`Unknown name ${name}`);
    };
  }

  private primary(scope: readonly string[]): Term {
    const token = this.tokens[this.position];
    if (token === "(") {
      this.position += 1;
      const inner = this.expression(scope);
      this.expect(")");
      return inner;
    }
    if (!isName(token)) {
      return this.fail("Unexpected token or end");
    }
    this.position += 1;
    return this.named(scope)(token);
  }

  /** Is the next token the start of an argument? */
  private get hasOperand(): boolean {
    const token = this.tokens[this.position];
    return token === "(" || (this.grammar.juxtaposed && isName(token));
  }

  private applications(scope: readonly string[]): Term {
    let term = this.primary(scope);
    while (this.hasOperand) {
      term = app(term)(this.primary(scope));
    }
    return term;
  }

  private expression(scope: readonly string[]): Term {
    const token = this.tokens[this.position];
    if (isName(token) && this.tokens[this.position + 1] === "=>") {
      this.position += 2;
      return lam(this.expression([token, ...scope]));
    }
    return this.applications(scope);
  }

  public parse(): Term {
    const term = this.expression([]);
    return this.position === this.tokens.length ? term : this.fail("Trailing tokens");
  }
}

const parseWith =
  (grammar: Grammar) =>
  (text: string): Term =>
    new Parser({ grammar, text }).parse();

const NONE: Definitions = () => {};

/** Reads JavaScript arrow notation: `a => b => c => a(c)(b(c))`. */
export const parseArrow = (text: string): Term =>
  parseWith({ definitions: NONE, juxtaposed: false })(text);

/** Reads calls of named terms: `S(K)(K)`. */
export const parseCalls = (definitions: Definitions): ((text: string) => Term) =>
  parseWith({ definitions, juxtaposed: false });

/** Reads the notation of the bird tables: `B (B W) (B B C)`. */
export const parseBirds = (definitions: Definitions): ((text: string) => Term) =>
  parseWith({ definitions, juxtaposed: true });
