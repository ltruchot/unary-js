import { expect, test } from "vite-plus/test";

import { knownBirds, nameOf, parseKnown, symbolsOf } from "../src/known.ts";
import { DEFAULT_BUDGET, trace } from "../src/reduce.ts";
import { parseArrow } from "../src/syntax.ts";
import { normalText, traceText } from "./helpers.ts";

/** The birds of the tables that come with an expression in other birds. */
const expressed = knownBirds.flatMap((bird) =>
  bird.is === undefined ? [] : [{ symbol: bird.symbol, is: bird.is, term: bird.term }],
);

test("every expression of the tables gives the bird it claims", () => {
  expect(expressed.map((bird) => [bird.symbol, traceText(parseKnown(bird.is))])).toEqual(
    expressed.map((bird) => [bird.symbol, traceText(bird.term)]),
  );
});

test("the two reducers agree", () => {
  const terms = [
    ...expressed.map((bird) => parseKnown(bird.is)),
    ...knownBirds.map((bird) => bird.term),
  ];
  const decided = terms.filter((term) => normalText(term) !== "none");
  expect(decided).toHaveLength(100);
  expect(decided.map((term) => traceText(term))).toEqual(decided.map((term) => normalText(term)));
});

test("omega is a proven loop, Y is not decided, and an unused loop does no harm", () => {
  expect(trace(DEFAULT_BUDGET)(parseKnown("M M")).status).toBe("loop");
  expect(trace(DEFAULT_BUDGET)(parseKnown("Y")).status).toBe("budget");
  expect(normalText(parseKnown("M M"))).toBe("none");
  expect(normalText(parseKnown("K I (M M)"))).toBe("a => a");
});

test("the tables name the same bird several times", () => {
  expect(symbolsOf(parseArrow("a => a"))).toEqual(["I", "A", "I*", "I**"]);
  expect(nameOf(parseArrow("x => y => x"))).toBe("K");
  expect(nameOf(parseArrow("x => y => x(x)"))).toBe("CKM");
  expect(nameOf(parseArrow("x => y => x(y)(x)"))).toBeUndefined();
});
