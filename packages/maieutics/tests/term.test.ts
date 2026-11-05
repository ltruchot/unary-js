import { expect, test } from "vite-plus/test";

import { classify } from "../src/classify.ts";
import { bodies, catalan, close, count, forEachBody, isEtaReducible } from "../src/enumerate.ts";
import { parseArrow, toArrow, toLambda } from "../src/syntax.ts";
import { key } from "../src/term.ts";
import { range } from "../src/util.ts";
import { arrow } from "./helpers.ts";

const signature = (js: string): string => classify(parseArrow(js)).signature;

const pattern = (js: string): string => classify(parseArrow(js)).pattern;

/** The number of distinct bodies a cell enumerates, to compare with the formula. */
const distinct = (cell: { readonly params: number; readonly leaves: number }): number => {
  const seen = new Set<string>();
  forEachBody(cell)((body) => {
    seen.add(key(body));
  });
  return seen.size;
};

const cells = range(4).flatMap((params) =>
  range(5).map((leaves) => ({ params: params + 1, leaves: leaves + 1 })),
);

test("arrow notation reads and writes back", () => {
  const starling = "a => b => c => a(c)(b(c))";
  expect(toArrow(parseArrow(starling))).toBe(starling);
  expect(toLambda(parseArrow(starling))).toBe("λabc.ac(bc)");
  expect(toArrow(parseArrow("f => (x => f(x(x)))(x => f(x(x)))"))).toBe(
    "a => (b => a(b(b)))(b => a(b(b)))",
  );
  expect(() => parseArrow("a => b(a)")).toThrow("Unknown name b");
});

test("the enumeration has the size the formula gives", () => {
  expect(range(5).map((n) => catalan(n))).toEqual([1, 1, 2, 5, 14]);
  expect(cells.map((cell) => distinct(cell))).toEqual(cells.map((cell) => count(cell)));
  expect(cells.map((cell) => bodies(cell).length)).toEqual(cells.map((cell) => count(cell)));
  expect(count({ params: 3, leaves: 4 })).toBe(405);
});

test("eta: partial is identity", () => {
  const reducible = bodies({ params: 2, leaves: 2 })
    .filter((body) => isEtaReducible(body))
    .map((body) => toArrow(close(2)(body)));
  expect(reducible).toEqual(["a => b => a(b)"]);
  expect(arrow("a => b => a(b)")).toBe("a => a");
  expect(arrow("a => b => c => a(b)(c)")).toBe("a => a");
  expect(arrow("a => b => b(a)")).toBe("a => b => b(a)");
});

test("the four effects", () => {
  expect(signature("a => a")).toBe("I");
  expect(signature("a => b => c => a(b(c))")).toBe("B");
  expect(signature("a => b => c => a(c)(b)")).toBe("C");
  expect(signature("a => b => a")).toBe("K");
  expect(signature("a => b => a(b)(b)")).toBe("W");
  expect(signature("a => b => c => a(c)(b(c))")).toBe("BCW");
  expect(pattern("a => b => c => a(c)(b)")).toBe(pattern("a => b => c => c(b)(a)"));
});
