import { rulesOf } from "../src/exact.ts";
import type { Term } from "../src/term.ts";
import { range } from "../src/util.ts";

// The other criterion of Broda and Damas (their corollary 6.2): a set is a basis if and
// only if every path of 0 and 1 rewrites to "1" with the lines of its rules, a left side
// replaced by its right side anywhere in the path. It shares no code with the equations of
// `exact.ts`: where the two agree, a slip in one of them is unlikely.

interface Line {
  readonly left: string;
  readonly right: string;
}

const linesOf = (birds: readonly Term[]): readonly Line[] =>
  birds
    .flatMap((bird) => rulesOf(bird))
    .flatMap((rule) =>
      rule.left === undefined ? [] : [{ left: rule.left, right: `${"0".repeat(rule.zeros)}1` }],
    );

/** The path with a line applied at a place, when its left side is there. */
const applied =
  (path: string) =>
  (line: Line) =>
  (place: number): string[] =>
    path.startsWith(line.left, place)
      ? [`${path.slice(0, place)}${line.right}${path.slice(place + line.left.length)}`]
      : [];

/** Every path one line away from `path`. */
const next =
  (lines: readonly Line[]) =>
  (path: string): string[] =>
    lines.flatMap((line) =>
      range(Math.max(0, path.length - line.left.length + 1)).flatMap((place) =>
        applied(path)(line)(place),
      ),
    );

const LIMITS = { length: 12, paths: 8000 };

/** Does the path rewrite to "1"? `false` also when the limits stop the search. */
const reachesOne =
  (lines: readonly Line[]) =>
  (start: string): boolean => {
    const seen = new Set([start]);
    let frontier = [start];
    while (frontier.length > 0 && !seen.has("1") && seen.size < LIMITS.paths) {
      const fresh = frontier
        .flatMap((path) => next(lines)(path))
        .filter((path) => path.length <= LIMITS.length && !seen.has(path));
      frontier = [...new Set(fresh)];
      for (const path of frontier) {
        seen.add(path);
      }
    }
    return seen.has("1");
  };

/** Every path of at most three steps. */
const PATHS = [
  "",
  "0",
  "1",
  "00",
  "01",
  "10",
  "11",
  "000",
  "001",
  "010",
  "011",
  "100",
  "101",
  "110",
  "111",
];

/** Do all the short paths rewrite to "1" with the rules of these birds? */
export const rewritesAll = (birds: readonly Term[]): boolean => {
  const lines = linesOf(birds);
  return PATHS.every((path) => reachesOne(lines)(path));
};
