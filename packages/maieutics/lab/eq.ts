import { rulesOf } from "../src/exact.ts";
import { parseArrow } from "../src/syntax.ts";
for (const js of ["a => b => c => a", "a => b => c => d => e => f => e(f)(d(a))(b)"])
  console.log(
    js,
    rulesOf(parseArrow(js))
      .map((r) => `${r.left ?? "⊗"} ⇐ ${"0".repeat(r.zeros)}1`)
      .join(" ; "),
  );
