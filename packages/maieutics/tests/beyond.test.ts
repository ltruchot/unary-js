import { expect, test } from "vite-plus/test";

import { closedTerms, runClosed } from "../src/beyond.ts";
import { runCell } from "../src/census.ts";
import { range, sum } from "../src/util.ts";
import { budget } from "./helpers.ts";

/** The number of terms of a size under `depth` lambdas, by recurrence instead of by listing. */
const countTerms =
  (size: number) =>
  (depth: number): number =>
    size === 1
      ? depth
      : countTerms(size - 1)(depth + 1) +
        sum(
          range(size - 2).map(
            (left) => countTerms(left + 1)(depth) * countTerms(size - 2 - left)(depth),
          ),
        );

const sizes = [2, 3, 4, 5, 6, 7, 8, 9];

test("the census of a cell matches the formula and names its birds", () => {
  const cell = runCell({ kind: "cell", params: 3, leaves: 4 });
  expect(cell.enumerated).toBe(cell.expected);
  expect(cell.known.toSorted()).toEqual(["H", "S", "S'", "W*"]);
  const linear = runCell({ kind: "cell", params: 3, leaves: 3 });
  // Each parameter once: 3! orders × 2 groupings = 12, minus `abc` and `bac`, which eta removes.
  expect(linear.bySignature).toMatchObject({ B: 1, BC: 5, C: 4 });
});

test("closed terms are counted two ways", () => {
  expect(sizes.map((size) => closedTerms(size).length)).toEqual([1, 2, 4, 13, 42, 139, 506, 1915]);
  expect(sizes.map((size) => closedTerms(size).length)).toEqual(
    sizes.map((size) => countTerms(size)(0)),
  );
});

test("the first term that never ends is self-application applied to itself", () => {
  const loops = sizes.map(
    (size) => runClosed({ kind: "closed", size, chunk: 0, chunks: 1, budget }).loops,
  );
  expect(loops).toEqual([[], [], [], [], [], [], [], ["(a => a(a))(a => a(a))"]]);
});
