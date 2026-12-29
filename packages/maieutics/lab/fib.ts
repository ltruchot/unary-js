import { toBricks } from "../src/abstraction.ts";
import { closure, expression } from "../src/derive.ts";
import { knownBirds, nameOf } from "../src/known.ts";
import { normalize } from "../src/reduce.ts";
import { parseArrow, toArrow, toLambda } from "../src/syntax.ts";
import { app, isProper, key, size } from "../src/term.ts";

// Fibonacci with functions only: no number, no if, no recursion. A pair (a, b) becomes (b, a + b), n times.
const pair = "(x => y => f => f(x)(y))";
const first = "(p => p(x => y => x))";
const second = "(p => p(x => y => y))";
const add = "(m => n => f => x => m(f)(n(f)(x)))";
const zero = "(f => x => x)";
const one = "(f => x => f(x))";
const step = `(p => ${pair}(${second}(p))(${add}(${first}(p))(${second}(p))))`;
const fibText = `n => ${first}(n(${step})(${pair}(${zero})(${one})))`;
const fib = parseArrow(fibText);
console.log("as written:", size(fib), "symbols; proper combinator:", isProper(fib));
const nf = normalize({ steps: 100000, nodes: 5000 })(fib);
console.log("normal form:", nf ? `${size(nf)} symbols: ${toArrow(nf)}` : "none within the budget");
const church = (n: number) => parseArrow(`f => x => ${"f(".repeat(n)}x${")".repeat(n)}`);
for (const n of [0, 1, 2, 5, 6, 10]) {
  const r = normalize({ steps: 1000000, nodes: 100000 })(app(fib)(church(n)));
  const count = r ? (toArrow(r).match(/a\(/g) ?? []).length : -1;
  console.log(`fib(${n}) = ${count}   ${r && size(r) < 40 ? toArrow(r) : ""}`);
}
const sk = toBricks(nf ?? fib);
console.log(
  "with S, K, I by bracket abstraction:",
  JSON.stringify(Object.keys(sk)),
  (sk as any).cost ?? "",
);
console.log(String((sk as any).expression ?? "").slice(0, 400));
