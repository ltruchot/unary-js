import { parseSync } from "vite";

import { etaReduce } from "./reduce.ts";
import { app, lam, variable } from "./term.ts";
import type { Term } from "./term.ts";
import { range } from "./util.ts";

// The bird hidden in a function of real code. A function `a => b => body` is read as a tree
// of calls. Whatever is not one of its parameters is a hole: a name from outside, a
// literal, an operator. The holes, in the order they first appear, become parameters placed
// before the function's own, and the result is a proper combinator: the shape of the code.
//
//   (b1) => (b2) => not(and(b1)(b2))    holes `not`, `and`    a => b => c => d => a(b(c)(d))
//
// A construct that is not a call and holds parameters (`b === a`, `[...acc, f(x)]`) is one
// hole applied to the parameters and the calls it holds, in the order they appear. An inner
// function is one hole applied to the parameters it holds; it is also read on its own.

type Tree = { readonly leaf: string } | { readonly fn: Tree; readonly arg: Tree };

export interface Hidden {
  /** The name the function is declared with, or `(inner)`. */
  readonly name: string;
  /** The source of the function, on one line. */
  readonly code: string;
  readonly params: number;
  readonly holes: number;
  readonly bird: Term;
  /**
   * The pattern of each call inside the body, the whole body included: the same tree with
   * every name, parameter or hole, numbered in the order it first appears.
   */
  readonly patterns: readonly Term[];
}

export interface Reading {
  readonly found: readonly Hidden[];
  /** The functions with a block for a body, or with a parameter that is not one name. */
  readonly skipped: number;
}

const ARROW = "ArrowFunctionExpression";

/** The fields of a node that hold types, not code. */
const TYPES = new Set(["typeAnnotation", "typeArguments", "typeParameters", "returnType"]);

/** The nodes that only wrap an expression. */
const WRAPPERS = new Set([
  "ParenthesizedExpression",
  "TSNonNullExpression",
  "TSAsExpression",
  "TSSatisfiesExpression",
  "TSInstantiationExpression",
]);

const field =
  (name: string) =>
  (node: unknown): unknown =>
    typeof node === "object" && node !== null ? Reflect.get(node, name) : undefined;

const kindOf = (node: unknown): string => {
  const kind = field("type")(node);
  return typeof kind === "string" ? kind : "";
};

const isNode = (value: unknown): boolean => kindOf(value) !== "";

const isList = (value: unknown): value is readonly unknown[] => Array.isArray(value);

const listOf = (value: unknown): readonly unknown[] => (isList(value) ? value : []);

const nodesIn = (value: unknown): readonly unknown[] =>
  isList(value) ? value.filter((one) => isNode(one)) : [value].filter((one) => isNode(one));

const children = (node: unknown): readonly unknown[] =>
  typeof node === "object" && node !== null
    ? Object.entries(node)
        .filter(([name]) => !TYPES.has(name))
        .flatMap(([, value]) => nodesIn(value))
    : [];

interface Placed {
  readonly node: unknown;
  readonly parent: unknown;
}

/** A node and everything under it, each with its parent, in the order of the source. */
const under =
  (parent?: unknown) =>
  (node: unknown): readonly Placed[] => [
    { node, parent },
    ...children(node).flatMap((child) => under(node)(child)),
  ];

const unwrap = (node: unknown): unknown =>
  WRAPPERS.has(kindOf(node)) ? unwrap(field("expression")(node)) : node;

interface Chain {
  readonly params: readonly string[];
  readonly body: unknown;
}

/** The name of the one parameter of an arrow function; none is a parameter never used. */
const paramOf =
  (rank: number) =>
  (arrow: unknown): string | undefined => {
    const params = listOf(field("params")(arrow));
    const name = field("name")(params[0]);
    if (params.length === 0) {
      return `()${String(rank)}`;
    }
    return params.length === 1 && kindOf(params[0]) === "Identifier" && typeof name === "string"
      ? name
      : undefined;
  };

/** `a => b => body` as its parameters and its body, when the body is one expression. */
const chainOf = (arrow: unknown): Chain | undefined => {
  const params: string[] = [];
  let body = arrow;
  while (kindOf(body) === ARROW) {
    const param = paramOf(params.length)(body);
    if (param === undefined) {
      return undefined;
    }
    params.push(param);
    body = unwrap(field("body")(body));
  }
  return kindOf(body) === "BlockStatement" ? undefined : { params, body };
};

/** A name that is a variable, and not the `length` of `xs.length`. */
const isVariable = ({ node, parent }: Placed): boolean =>
  kindOf(node) === "Identifier" &&
  !(
    kindOf(parent) === "MemberExpression" &&
    field("property")(parent) === node &&
    field("computed")(parent) !== true
  );

interface Scope {
  readonly isParam: (name: string) => boolean;
  readonly textOf: (node: unknown) => string;
}

/** The parameters a node holds, each once, in the order they appear. */
const held =
  (scope: Scope) =>
  (node: unknown): readonly string[] => [
    ...new Set(
      under()(node)
        .filter((placed) => isVariable(placed))
        .map((placed) => String(field("name")(placed.node)))
        .filter((name) => scope.isParam(name)),
    ),
  ];

const apply =
  (fn: Tree) =>
  (arg: Tree): Tree => ({ fn, arg });

const applyAll =
  (head: Tree) =>
  (args: readonly Tree[]): Tree => {
    let tree = head;
    for (const arg of args) {
      tree = apply(tree)(arg);
    }
    return tree;
  };

/** The children of a node that are code to read: not the `length` of `xs.length`. */
const parts = (node: unknown): readonly unknown[] =>
  kindOf(node) === "MemberExpression" && field("computed")(node) !== true
    ? [field("object")(node)]
    : children(node);

const paramLeaf = (param: string): Tree => ({ leaf: `param:${param}` });

const convert =
  (scope: Scope) =>
  (raw: unknown): Tree => {
    const node = unwrap(raw);
    const name = field("name")(node);
    if (kindOf(node) === "Identifier" && typeof name === "string") {
      return { leaf: `${scope.isParam(name) ? "param" : "hole"}:${name}` };
    }
    if (kindOf(node) === "CallExpression") {
      const args = listOf(field("arguments")(node)).map((arg) => convert(scope)(arg));
      // `f()` is `f` applied to nothing: one more hole.
      return applyAll(convert(scope)(field("callee")(node)))(
        args.length === 0 ? [{ leaf: "hole:()" }] : args,
      );
    }
    return applyAll({ leaf: `hole:${scope.textOf(node)}` })(pieces(scope)(node));
  };

/** What a construct that is not a call gives to its hole: its parameters and its calls. */
const pieces =
  (scope: Scope) =>
  (construct: unknown): readonly Tree[] => {
    if (kindOf(construct) === ARROW) {
      return held(scope)(construct).map((param) => paramLeaf(param));
    }
    return parts(construct).flatMap((raw) => {
      const node = unwrap(raw);
      if (held(scope)(node).length === 0) {
        return [];
      }
      return kindOf(node) === "Identifier" || kindOf(node) === "CallExpression"
        ? [convert(scope)(node)]
        : pieces(scope)(node);
    });
  };

const leavesOf = (tree: Tree): readonly string[] =>
  "leaf" in tree ? [tree.leaf] : [...leavesOf(tree.fn), ...leavesOf(tree.arg)];

const termOf =
  (names: readonly string[]) =>
  (tree: Tree): Term =>
    "leaf" in tree
      ? variable(names.length - 1 - names.lastIndexOf(tree.leaf))
      : app(termOf(names)(tree.fn))(termOf(names)(tree.arg));

const close =
  (count: number) =>
  (body: Term): Term => {
    let term = body;
    for (const _ of range(count)) {
      term = lam(term);
    }
    return term;
  };

const textIn =
  (source: string) =>
  (node: unknown): string =>
    source.slice(Number(field("start")(node)), Number(field("end")(node)));

/** The arguments of a call `head(x)(y)(z)`, the first one first. */
const argsOf = (tree: Tree): readonly Tree[] =>
  "leaf" in tree ? [] : [...argsOf(tree.fn), tree.arg];

/** A call and every call among its arguments. `head(x)` inside `head(x)(y)` is not one. */
const callsIn = (tree: Tree): readonly Tree[] =>
  "leaf" in tree ? [] : [tree, ...argsOf(tree).flatMap((arg) => callsIn(arg))];

const patternOf = (tree: Tree): Term => {
  const names = [...new Set(leavesOf(tree))];
  return etaReduce(close(names.length)(termOf(names)(tree)));
};

const oneLine = (text: string): string => text.replaceAll(/\s+/gu, " ");

const declaredName = (parent: unknown): string => {
  const name = field("name")(field("id")(parent));
  return kindOf(parent) === "VariableDeclarator" && typeof name === "string" ? name : "(inner)";
};

/** The first function of a chain: `a => …`, not the `b => …` inside it. */
const isHead = ({ node, parent }: Placed): boolean =>
  kindOf(node) === ARROW && !(kindOf(parent) === ARROW && field("body")(parent) === node);

const read =
  (source: string) =>
  ({ node, parent }: Placed): Hidden | undefined => {
    const chain = chainOf(node);
    if (chain === undefined) {
      return undefined;
    }
    const textOf = textIn(source);
    const tree = convert({ isParam: (name) => chain.params.includes(name), textOf })(chain.body);
    const holes = [...new Set(leavesOf(tree).filter((leaf) => leaf.startsWith("hole:")))];
    const names = [...holes, ...chain.params.map((param) => `param:${param}`)];
    return {
      name: declaredName(parent),
      code: oneLine(textOf(node)),
      params: chain.params.length,
      holes: holes.length,
      bird: etaReduce(close(names.length)(termOf(names)(tree))),
      patterns: callsIn(tree).map((call) => patternOf(call)),
    };
  };

/** The bird hidden in each function of a TypeScript source. */
export const readSource = (source: string): Reading => {
  const heads = under()(parseSync("source.ts", source).program).filter((placed) => isHead(placed));
  const found = heads.flatMap((head) => {
    const hidden = read(source)(head);
    return hidden === undefined ? [] : [hidden];
  });
  return { found, skipped: heads.length - found.length };
};
