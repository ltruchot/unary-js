import { code, grid } from "./markdown.ts";
import type { TableReport } from "./table-report.ts";
import { range } from "./util.ts";

// What results/summary.md says about the primes.

const ceilingText = (table: TableReport): string => {
  const { ceiling } = table.sieve;
  return ceiling === undefined
    ? "The primes found do not build S and K within these limits: larger sizes may hold more primes."
    : `**There is no prime of size ${String(ceiling.size)} or more.** The primes build S, as \`${ceiling.starling}\`, and K, as \`${ceiling.kestrel}\`; S and K build every bird (section 5).`;
};

export const primesLines = (table: TableReport): readonly string[] => [
  "A bird is **prime** when the strictly smaller birds do not build it, by any expression. A product X(Y), a composition, the same bird with its arguments in another order: each is one expression among the others.",
  "",
  `The search tries every expression whose sub-expressions are all birds up to size ${String(table.sieve.through)}, with a normal form within the budget. Within that limit, a size marked exhaustive leaves nothing untried. A prime marked proven is one no expression at all can build.`,
  "",
  grid(["size", "birds", "primes", "exhaustive"])(
    table.sieve.bySize.map((one) => [
      one.size,
      one.birds,
      one.primes,
      one.saturated ? "yes" : "no",
    ]),
  ),
  "",
  ceilingText(table),
  "",
  `What the primes rebuild, through birds up to size ${String(table.sieve.through)} (the others need a larger bird on the way):`,
  "",
  grid(["size", "birds", "rebuilt from the primes"])(
    table.sieve.reach.map((one) => [one.size, one.birds, one.rebuilt]),
  ),
  "",
  `The ${String(table.primes.length)} primes:`,
  "",
  grid(["bird", "definition", "size", "proven", "same shape as"])(
    table.primes.map((bird) => [
      bird.bird,
      code(bird.js),
      bird.size,
      bird.proof ?? "",
      bird.reorders ?? "",
    ]),
  ),
  "",
];

const cellText =
  (table: TableReport) =>
  (params: number) =>
  (leaves: number): string => {
    const cell = table.atoms.cells.find((one) => one.params === params && one.leaves === leaves);
    return cell === undefined ? "" : `${String(cell.atoms)} / ${String(cell.birds)}`;
  };

const cellRow =
  (table: TableReport) =>
  (leaves: number) =>
  (params: number): readonly string[] =>
    [String(params)].concat(range(leaves).map((leaf) => cellText(table)(params)(leaf + 1)));

export const atomsLines = (table: TableReport): readonly string[] => {
  const { atoms } = table;
  const params = Math.max(...atoms.cells.map((cell) => cell.params));
  const leaves = Math.max(...atoms.cells.map((cell) => cell.leaves));
  return [
    "### Without a measure: the atoms",
    "",
    "The size is one measure among others, and the primes depend on it. A bird has two coordinates that do not: its number of parameters and its number of leaves. A bird is **below** another when it has no more of either, and fewer of one. A bird built from the birds below it is composite for every measure that grows with both coordinates; the others are the **atoms**. Every prime, for any such measure, is an atom.",
    "",
    `The atoms among the birds up to size ${String(atoms.upTo)}, searched through the birds up to size ${String(atoms.through)}: ${String(atoms.total)}. In each cell, atoms / birds:`,
    "",
    grid(["parameters", ...range(leaves).map((leaf) => `leaves: ${String(leaf + 1)}`)])(
      range(params).map((param) => cellRow(table)(leaves)(param + 1)),
    ),
    "",
    `The atoms that are not primes (${String(atoms.notPrime.length)}): ${atoms.notPrime.map((bird) => code(bird.bird)).join(" ")}`,
    "",
    `A second opinion: every expression found was built again from its birds and reduced by the step-by-step reducer. For the primes, ${String(table.sieve.checked.confirmed)} of ${String(table.sieve.checked.found)} give the bird and ${String(table.sieve.checked.refuted)} give another; for the atoms, ${String(atoms.checked.confirmed)} of ${String(atoms.checked.found)}, and ${String(atoms.checked.refuted)}.`,
    "",
  ];
};
