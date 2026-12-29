import { isLinearBasis } from "../src/exact.ts";
import { parseArrow } from "../src/syntax.ts";
const p = parseArrow;
const B = p("a => b => c => a(b(c))"),
  T = p("a => b => b(a)"),
  I = p("a => a"),
  Bp = p("a => b => c => b(a(c))"),
  T3 = p("a => b => c => b(a)(c)");
console.log(
  "B T I",
  isLinearBasis([B, T, I]),
  "| B T3 I",
  isLinearBasis([B, T3, I]),
  "| B B' I",
  isLinearBasis([B, Bp, I]),
  "| B T",
  isLinearBasis([B, T]),
);
