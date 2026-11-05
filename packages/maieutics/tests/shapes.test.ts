import { expect, test } from "vite-plus/test";

import { gridUpTo } from "../src/grid.ts";
import { nameOf } from "../src/known.ts";
import { shapeOf, shapesUpTo } from "../src/shapes.ts";
import { parseArrow, toLambda } from "../src/syntax.ts";
import { key } from "../src/term.ts";

const grid = gridUpTo(10);

const shape = (text: string): string => toLambda(shapeOf(parseArrow(text)));

const standsFor = (text: string): string | undefined => {
  const one = grid.get(key(parseArrow(text)));
  return one === undefined ? undefined : nameOf(shapesUpTo(10).standsFor(one).term);
};

test("the shape of a bird: its parameters in the order they are first used", () => {
  expect(shape("a => b => b(a)")).toBe("λa.a");
  expect(shape("a => b => c => a(c)(b)")).toBe("λa.a");
  expect(shape("a => b => c => b(c)(a(c))")).toBe(shape("a => b => c => a(c)(b(c))"));
  expect(shape("a => b => c => a(b(c))(c)")).not.toBe(shape("a => b => c => a(c)(b(c))"));
  expect(
    ["a => b => b", "a => b => b(a)(a)", "a => b => c => c(b(a))", "a => b => c => b(c)(a(c))"].map(
      (text) => standsFor(text),
    ),
  ).toEqual(["K", "W", "B", "S"]);
  expect(standsFor("a => b => c => a(c)(b(c))")).toBe("S");
});
