import { readFileSync } from "node:fs";
import * as vite from "vite";
const src = readFileSync("../lib/src/xs_misc.ts", "utf8");
console.log(Object.keys(vite).filter((k) => /parse/i.test(k)));
try {
  const ast = (vite as any).parseAst(src, { lang: "ts" });
  console.log("ts ok", ast.body.length, ast.body[10].type);
} catch (e) {
  console.log("ts fail", String(e).slice(0, 200));
}
