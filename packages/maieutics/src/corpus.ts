import { basename } from "node:path";

import { label } from "./bases.ts";
import { classify } from "./classify.ts";
import type { Hidden } from "./hidden.ts";
import { nameOf } from "./known.ts";
import { code, grid } from "./markdown.ts";
import { reorderedNames } from "./reorder.ts";
import { toArrow } from "./syntax.ts";
import { key, size } from "./term.ts";
import { sortBy, sum } from "./util.ts";

// What `vp run mine` writes: the birds hidden in the functions of real code, most frequent
// first.

/** The examples kept for each bird, and how much of one the table shows. */
const EXAMPLES = 3;
const EXAMPLE_WIDTH = 90;

export interface Sighting extends Hidden {
  readonly file: string;
}

export const placedIn =
  (path: string) =>
  (hidden: Hidden): Sighting => ({ ...hidden, file: basename(path) });

interface Row {
  readonly bird: string;
  readonly js: string;
  readonly named: boolean;
  /** Without a name: the known birds it is, with its parameters in another order. */
  readonly reordered: readonly string[];
  /** How many functions hide this bird. */
  readonly count: number;
  readonly size: number;
  readonly params: number;
  readonly leaves: number;
  readonly effects: string;
  readonly examples: readonly string[];
}

const rowOf = (sightings: readonly Sighting[]): Row[] => {
  const [first] = sightings;
  if (first === undefined) {
    return [];
  }
  const profile = classify(first.bird);
  return [
    {
      bird: label({ term: first.bird }),
      js: toArrow(first.bird),
      named: nameOf(first.bird) !== undefined,
      reordered: nameOf(first.bird) === undefined ? reorderedNames(first.bird) : [],
      count: sightings.length,
      size: size(first.bird),
      params: profile.params,
      leaves: profile.leaves,
      effects: profile.signature,
      examples: sightings.slice(0, EXAMPLES).map((one) => `${one.file} ${one.name}: ${one.code}`),
    },
  ];
};

const groupsOf = (sightings: readonly Sighting[]): readonly (readonly Sighting[])[] => {
  const groups = new Map<string, Sighting[]>();
  for (const sighting of sightings) {
    const name = key(sighting.bird);
    groups.set(name, [...(groups.get(name) ?? []), sighting]);
  }
  return [...groups.values()];
};

export interface Corpus {
  readonly directories: readonly string[];
  readonly files: number;
  readonly functions: number;
  readonly skipped: number;
  readonly birds: number;
  readonly named: number;
  /** The functions that hide a bird with a name. */
  readonly functionsOnNamed: number;
  readonly rows: readonly Row[];
}

export interface Read {
  readonly directories: readonly string[];
  readonly files: number;
  readonly skipped: number;
  readonly sightings: readonly Sighting[];
}

export const corpusOf = (read: Read): Corpus => {
  const rows = sortBy<Row>([(row) => -row.count, (row) => row.size, (row) => row.js])(
    groupsOf(read.sightings).flatMap((group) => rowOf(group)),
  );
  const named = rows.filter((row) => row.named);
  return {
    directories: read.directories,
    files: read.files,
    functions: read.sightings.length,
    skipped: read.skipped,
    birds: rows.length,
    named: named.length,
    functionsOnNamed: sum(named.map((row) => row.count)),
    rows,
  };
};

export const corpusMarkdown = (corpus: Corpus): string => {
  const repeated = corpus.rows.filter((row) => row.count > 1);
  return [
    "# The birds hidden in real code",
    "",
    `Read: ${String(corpus.files)} files of ${corpus.directories.map((one) => code(one)).join(", ")}. A function \`a => b => body\` is read as a tree of calls; what is not one of its parameters (a name from outside, a literal, an operator) is a hole, and the holes come first, in the order they appear. The result is the shape of the code, as a bird.`,
    "",
    `${String(corpus.functions)} functions read (${String(corpus.skipped)} left out: a block for a body, or a parameter that is not one name). They hide ${String(corpus.birds)} distinct birds; ${String(corpus.named)} have a name, and ${String(corpus.functionsOnNamed)} of the ${String(corpus.functions)} functions hide one of those.`,
    "",
    `The birds hidden more than once (${String(repeated.length)}); the others are in corpus.json:`,
    "",
    grid(["functions", "bird", "definition", "size", "effects", "an example"])(
      repeated.map((row) => [
        row.count,
        row.named ? row.bird : row.reordered.map((name) => `${name}, reordered`)[0],
        code(row.js),
        row.size,
        row.effects,
        code((row.examples[0] ?? "").slice(0, EXAMPLE_WIDTH)),
      ]),
    ),
    "",
  ].join("\n");
};
