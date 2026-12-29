import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import * as vite from "vite";
import { nameOf } from "../src/known.ts";
import { etaReduce } from "../src/reduce.ts";
import { toArrow } from "../src/syntax.ts";
import { app, key, lam, peel, size, variable } from "../src/term.ts";
import type { Term } from "../src/term.ts";

type Node = { type: string; start: number; end: number; [k: string]: any };
type Tree = { leaf: string } | { fn: Tree; arg: Tree };
const WRAP = new Set([
  "ParenthesizedExpression",
  "TSNonNullExpression",
  "TSAsExpression",
  "TSSatisfiesExpression",
  "TSInstantiationExpression",
  "TSTypeAssertion",
]);
const unwrap = (n: Node): Node => (WRAP.has(n.type) ? unwrap(n.expression) : n);
const isNode = (v: any): v is Node => v && typeof v === "object" && typeof v.type === "string";
const kids = (n: Node): Node[] =>
  Object.entries(n)
    .filter(
      ([k]) => !["typeAnnotation", "typeArguments", "typeParameters", "returnType"].includes(k),
    )
    .flatMap(([, v]) => (Array.isArray(v) ? v.filter(isNode) : isNode(v) ? [v] : []));
const walk = (n: Node, f: (n: Node, parent?: Node) => void, parent?: Node): void => {
  f(n, parent);
  for (const k of kids(n)) walk(k, f, n);
};

const files = (dir: string): string[] =>
  readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory()
      ? files(p)
      : p.endsWith(".ts") && !p.endsWith(".test.ts")
        ? [p]
        : [];
  });

interface Found {
  file: string;
  name: string;
  code: string;
  bird: Term;
  holes: number;
  params: number;
}
const found: Found[] = [];
let skipped = 0;

for (const file of process.argv.slice(2).flatMap(files)) {
  const src = readFileSync(file, "utf8");
  const ast: Node = (vite as any).parseAst(src, { lang: "ts" });
  const text = (n: Node) => src.slice(n.start, n.end);
  walk(ast, (node, parent) => {
    if (node.type !== "ArrowFunctionExpression") return;
    if (parent?.type === "ArrowFunctionExpression" && parent.body === node) return; // not the head of its chain
    const params: string[] = [];
    let cur: Node = node;
    let ok = true;
    while (cur.type === "ArrowFunctionExpression") {
      if (cur.params.length === 0) params.push(`_${params.length}`);
      else if (cur.params.length === 1 && cur.params[0].type === "Identifier")
        params.push(cur.params[0].name);
      else {
        ok = false;
        break;
      }
      cur = unwrap(cur.body);
    }
    if (!ok || cur.type === "BlockStatement") {
      skipped += 1;
      return;
    }
    const bound = new Set(params);
    const uses = (n: Node): string[] => {
      const out: string[] = [];
      walk(n, (m) => {
        if (m.type === "Identifier" && bound.has(m.name) && !out.includes(m.name)) out.push(m.name);
      });
      return out;
    };
    const convert = (raw: Node): Tree => {
      const n = unwrap(raw);
      if (n.type === "Identifier")
        return { leaf: bound.has(n.name) ? `p:${n.name}` : `h:${n.name}` };
      if (n.type === "CallExpression") {
        const head = convert(n.callee);
        if (n.arguments.length === 0) return { fn: head, arg: { leaf: "h:()" } };
        return n.arguments.reduce((acc: Tree, a: Node) => ({ fn: acc, arg: convert(a) }), head);
      }
      const captured = uses(n);
      if (captured.length === 0) return { leaf: `h:${text(n)}` };
      // an opaque construct that holds parameters: one hole, applied to what it captures
      let blank = text(n);
      return captured.reduce((acc: Tree, p) => ({ fn: acc, arg: { leaf: `p:${p}` } }), {
        leaf: `h:${n.type}:${blank}`,
      } as Tree);
    };
    const tree = convert(cur);
    const holes: string[] = [];
    const scan = (t: Tree): void => {
      if ("leaf" in t) {
        if (t.leaf.startsWith("h:") && !holes.includes(t.leaf)) holes.push(t.leaf);
      } else {
        scan(t.fn);
        scan(t.arg);
      }
    };
    scan(tree);
    const names = [...holes, ...params.map((p) => `p:${p}`)];
    const toTerm = (t: Tree): Term =>
      "leaf" in t
        ? variable(names.length - 1 - names.lastIndexOf(t.leaf))
        : app(toTerm(t.fn))(toTerm(t.arg));
    let term = toTerm(tree);
    for (let i = 0; i < names.length; i += 1) term = lam(term);
    const bird = etaReduce(term);
    const decl = parent?.type === "VariableDeclarator" ? parent.id.name : "(inner)";
    found.push({
      file: file.split("/").at(-1),
      name: decl,
      code: text(node).replaceAll(/\s+/g, " ").slice(0, 90),
      bird,
      holes: holes.length,
      params: params.length,
    });
  });
}
console.log(
  `${found.length} functions read, ${skipped} skipped (a block body or a destructured parameter)`,
);
const groups = new Map<string, Found[]>();
for (const f of found) {
  const k = key(f.bird);
  groups.set(k, [...(groups.get(k) ?? []), f]);
}
const rows = [...groups.values()].sort(
  (a, b) => b.length - a.length || size(a[0].bird) - size(b[0].bird),
);
console.log(
  `${rows.length} distinct birds; named: ${rows.filter((r) => nameOf(r[0].bird)).length}`,
);
for (const r of rows) {
  const b = r[0].bird;
  console.log(
    `${String(r.length).padStart(3)}  ${(nameOf(b) ?? "—").padEnd(5)} size ${String(size(b)).padStart(2)}  ${toArrow(b)}`,
  );
  if (process.env.SHOW)
    for (const f of r.slice(0, 3)) console.log(`        ${f.file} ${f.name}: ${f.code}`);
}
