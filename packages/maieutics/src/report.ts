import { isNamed } from "./analysis.ts";
import type { Described, KnownRow } from "./analysis.ts";
import type { InventoryReport } from "./bench.ts";
import type { Settings } from "./campaign.ts";
import type { CellResult } from "./census.ts";
import { code, grid } from "./markdown.ts";
import type { BeyondRow, BirdRow, Family } from "./more-reports.ts";
import { basesSection } from "./cores-report.ts";
import type { BasesStep } from "./cores-report.ts";
import { atomsLines, primesLines } from "./primes-report.ts";
import type { Scored, TableReport } from "./table-report.ts";
import { sortBy, sum } from "./util.ts";

// results/summary.md: the campaign in tables a person can read.

export interface Summary {
  readonly settings: Settings;
  readonly cells: readonly CellResult[];
  readonly known: readonly KnownRow[];
  readonly table: TableReport;
  readonly families: readonly Family[];
  readonly bases: BasesStep;
  readonly birds: readonly BirdRow[];
  readonly beyond: readonly BeyondRow[];
  readonly inventory: InventoryReport;
}

const codes = (texts: readonly string[]): readonly string[] => texts.map((text) => code(text));

const birds = (described: readonly Described[]): string =>
  described.map((one) => code(one.bird)).join(" ");

const SIGNATURES = ["I", "B", "C", "K", "W"];

const censusSection = (summary: Summary): string => {
  const total = sum(summary.cells.map((cell) => cell.enumerated));
  const left = total - sum(summary.cells.map((cell) => cell.etaReducible));
  const isExact = summary.cells.every((cell) => cell.enumerated === cell.expected);
  return [
    "## 1. The census",
    "",
    `${String(total)} terms enumerated: ${isExact ? "exactly" : "NOT"} the number the formula gives, in every cell. Eta removes ${String(total - left)} of them, and ${String(left)} birds are left.`,
    "",
    grid([
      "parameters",
      "leaves",
      "terms",
      "eta-reducible",
      "birds",
      "patterns",
      ...SIGNATURES.map((one) => `only ${one}`),
      "named",
    ])(
      summary.cells.map((cell) => [
        cell.params,
        cell.leaves,
        cell.enumerated,
        cell.etaReducible,
        cell.enumerated - cell.etaReducible,
        cell.patterns,
        ...SIGNATURES.map((one) => cell.bySignature[one] ?? 0),
        cell.known.join(" "),
      ]),
    ),
  ].join("\n");
};

const knownSection = (summary: Summary): string =>
  [
    "## 2. The known birds",
    "",
    grid(["bird", "name", "definition", "parameters", "leaves", "found", "note"])(
      summary.known.map((bird) => [
        bird.symbol,
        bird.name,
        code(bird.js),
        bird.params,
        bird.leaves,
        bird.found ? "yes" : "no",
        [
          bird.note,
          (bird.sameAs ?? []).length === 0 ? "" : `same as ${(bird.sameAs ?? []).join(", ")}`,
        ]
          .filter((part) => part !== "")
          .join("; "),
      ]),
    ),
  ].join("\n");

const SHOWN = 15;

const scores = (table: readonly Scored[]): string =>
  table
    .slice(0, SHOWN)
    .map((bird) => `${code(bird.bird)} ${String(bird.score)}`)
    .join(", ");

const tableSection = (summary: Summary): string => {
  const { table } = summary;
  const { products } = table;
  return [
    "## 3. The application table",
    "",
    `${String(table.birds)} birds up to size ${String(table.maxSize)}, so ${String(table.birds ** 2)} products X(Y): ${String(products.inGrid)} are birds of the grid, ${String(products.outside)} are larger birds, ${String(products.improper)} are not proper combinators, ${String(products.undecided)} are not decided within the budget.`,
    "",
    ...primesLines(table),
    ...atomsLines(table),
    `The birds that make the most composite birds, as the function of a product: ${scores(table.makers)}`,
    "",
    "The named birds:",
    "",
    grid(["bird", "definition", "size", "made by"])(
      table.named.map((bird) => [bird.bird, code(bird.js), bird.size, bird.madeBy]),
    ),
    "",
    `X(X) = X only for: ${birds(table.idempotent)}`,
    "",
    ...table.orders.map(
      (one) =>
        `Composed ${String(one.order)} times with itself, gives I: ${String(one.birds.length)} birds. ${birds(one.birds.slice(0, SHOWN))}`,
    ),
    "",
    `The widest images (the number of distinct birds X(Y) is): ${scores(table.widestImage)}`,
    "",
    `The most fixed points (the number of Y with X(Y) = Y): ${scores(table.mostFixedPoints)}`,
  ].join("\n");
};

const familiesSection = (summary: Summary): string =>
  [
    "## 4. The families grown from the identity",
    "",
    `${String(summary.families.length)} birds G give a family I, G(I), G(G(I))… that is larger at each of its first 5 steps.`,
    "",
    grid(["maker", "definition", "G(I)", "G(G(I))", "third", "fourth", "fifth"])(
      summary.families
        .slice(0, 60)
        .map((family) => [family.maker.bird, code(family.maker.js)].concat(codes(family.members))),
    ),
  ].join("\n");

const TOP = 20;

const birdTable = (rows: readonly BirdRow[]): string =>
  grid([
    "bird",
    "definition",
    "size",
    "effects",
    "made by",
    "from the aviary",
    "image",
    "adds to S, K",
  ])(
    rows.map((bird) => [
      bird.bird,
      code(bird.js),
      bird.size,
      bird.signature,
      bird.madeBy,
      bird.aviaryCost ?? "> 3",
      bird.image,
      bird.boost,
    ]),
  );

const best = (score: (bird: BirdRow) => number): ((rows: readonly BirdRow[]) => BirdRow[]) =>
  sortBy<BirdRow>([(bird) => -score(bird), (bird) => bird.id]);

const birdsSection = (summary: Summary): string => {
  const unnamed = summary.birds.filter((bird) => !isNamed(bird));
  return [
    "## 6. The birds without a name",
    "",
    `${String(unnamed.length)} of the ${String(summary.birds.length)} birds up to size 9 have no name.`,
    "",
    "What a bird adds to S and K (the small birds rebuilt with at most 7 birds), named or not:",
    "",
    birdTable(best((bird) => bird.boost)(summary.birds).slice(0, TOP)),
    "",
    "The unnamed primes:",
    "",
    birdTable(unnamed.filter((bird) => bird.madeBy === "prime").slice(0, TOP * 2)),
    "",
    "The unnamed birds that 3 known birds do not make, smallest first:",
    "",
    birdTable(unnamed.filter((bird) => bird.aviaryCost === undefined).slice(0, TOP)),
    "",
    "The unnamed birds with the widest image:",
    "",
    birdTable(best((bird) => bird.image)(unnamed).slice(0, TOP)),
  ].join("\n");
};

const beyondSection = (summary: Summary): string =>
  [
    "## 7. Beyond the proper combinators",
    "",
    grid([
      "size",
      "closed terms",
      "proven loops",
      "not decided",
      "proper normal forms so far",
      "other normal forms so far",
      "known",
      "first loops",
      "first not decided",
    ])(
      summary.beyond.map((one) => [
        one.size,
        one.terms,
        one.loop,
        one.undecided,
        one.properNormals,
        one.otherNormals,
        one.known.join(" "),
        codes(one.loops.slice(0, 2)).join(" "),
        codes(one.undecideds.slice(0, 2)).join(" "),
      ]),
    ),
  ].join("\n");

const inventorySection = (summary: Summary): string => {
  const { inventory } = summary;
  return [
    "## 8. The inventory",
    "",
    `${String(inventory.birds)} birds and their ${String(inventory.products)} products. On ${String(inventory.programs)} random programs, ${String(inventory.normalized)} have a normal form within the budget, and the table gives ${inventory.sameResults ? "the same normal form as the reducer for every one of them" : "DIFFERENT results"}.`,
  ].join("\n");
};

export const summarize = (summary: Summary): string =>
  `${[
    "# Campaign",
    `Settings: ${code(JSON.stringify({ ...summary.settings, threads: undefined }))}`,
    censusSection(summary),
    knownSection(summary),
    tableSection(summary),
    familiesSection(summary),
    basesSection(summary.bases),
    birdsSection(summary),
    beyondSection(summary),
    inventorySection(summary),
  ].join("\n\n")}\n`;
