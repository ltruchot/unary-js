import type { BasesStep, MinimalBases } from "./cores.ts";
import { code, grid } from "./markdown.ts";
import { sortBy } from "./util.ts";

export type { BasesStep } from "./cores.ts";

// What results/summary.md says about the smallest bases.

const LISTED = 60;

/** The bases by what the second opinion says of their two expressions. */
const verdicts = (
  minimal: MinimalBases,
): Readonly<Record<"atOnce" | "confirmed" | "refuted" | "unfinished", number>> => {
  const count = (keep: (found: MinimalBases["bases"][number]["verdicts"]) => boolean): number =>
    minimal.bases.filter((basis) => keep(basis.verdicts)).length;
  const confirmed = count((found) => found.every((one) => one === "confirmed"));
  const refuted = count((found) => found.includes("refuted"));
  const unfinished = count((found) => found.includes("unfinished"));
  return {
    confirmed,
    refuted,
    unfinished,
    atOnce: minimal.bases.length - confirmed - refuted - unfinished,
  };
};

const minimalLines = (minimal: MinimalBases): readonly string[] => {
  const { confirmed, atOnce, refuted, unfinished } = verdicts(minimal);
  const shortest = sortBy<MinimalBases["bases"][number]>([
    (basis) => basis.birds.length,
    (basis) => (basis.costs[0] ?? 0) + (basis.costs[1] ?? 0),
  ])(minimal.bases);
  return [
    "### The smallest bases",
    "",
    `A basis is **minimal** when no part of it is a basis: no measure in that. Every set of one, two or three of the ${String(minimal.birds)} birds up to size ${String(minimal.size)} was tried. A set is a basis when it builds S and K; the search uses the normal forms that are birds up to size ${String(minimal.through)}. A set is proven not to be a basis when none of its birds drops an argument, or none repeats one, or none has parentheses in its body (three theorems of Craig, in Curry and Feys, 1958), or none has three parameters or more (Statman, 1986).`,
    "",
    grid([
      "birds in a set",
      "sets",
      "hold a smaller basis",
      "proven not a basis",
      "minimal bases",
      "not decided",
    ])(
      minimal.rounds.map((round) => [
        round.of,
        round.sets,
        round.withSmallerBasis,
        round.ruledOut,
        round.bases,
        round.notDecided,
      ]),
    ),
    "",
    `Functions are equal here when they give the same results (eta): ${String(minimal.bases.filter((basis) => !basis.selector).length)} of the ${String(minimal.bases.length)} bases hold no selector (a bird that gives back one of its arguments), and build K only as \`a => b => c => d => a(c)(d)\`. Without eta they are not bases (Craig).`,
    "",
    `A second opinion: the step-by-step reducer confirms the expressions of S and K of ${String(confirmed)} of the ${String(minimal.bases.length)} bases. For ${String(atOnce)} more, an expression is too long for it, and the fast reducer confirms it on the whole expression at once. Contradicted: ${String(refuted)}. Not finished: ${String(unfinished)}. The ${String(Math.min(LISTED, shortest.length))} with the shortest expressions (the others are in bases.json):`,
    "",
    grid(["basis", "S", "birds in S", "K"])(
      shortest
        .slice(0, LISTED)
        .map((basis) => [
          basis.definitions.map((text) => code(text)).join(" + "),
          code(basis.proofs[0] ?? ""),
          basis.costs[0],
          code(basis.proofs[1] ?? ""),
        ]),
    ),
  ];
};

const LISTED_BASES = 20;

const worldLines = (world: BasesStep["worlds"][number]): readonly string[] => {
  const smallest = Math.min(...world.bases.map((basis) => basis.length));
  const shown = world.bases.filter((basis) => basis.length === smallest);
  return [
    `**The ${world.name} world**: ${String(world.birds)} birds with at most ${String(world.maxParams)} parameters.`,
    "",
    grid(["birds in a set", "sets", "hold a smaller basis", "minimal bases", "proven not a basis"])(
      world.rounds.map((round) => [
        round.of,
        round.sets,
        round.withSmallerBasis,
        round.bases,
        round.sets - round.withSmallerBasis - round.bases,
      ]),
    ),
    "",
    `Its ${String(shown.length)} smallest bases (${String(Math.min(LISTED_BASES, shown.length))} shown, all of them in bases.json):`,
    "",
    ...shown
      .slice(0, LISTED_BASES)
      .map((basis) => `- ${basis.map((text) => code(text)).join(" + ")}`),
    "",
  ];
};

const worldsLines = (worlds: BasesStep["worlds"]): readonly string[] => [
  "### Two worlds with nothing left undecided",
  "",
  "A linear bird uses each of its parameters once; an affine bird, at most once. For a set of such birds, Broda and Damas (1997, theorems 3.7 and 4.4) give conditions that are necessary and sufficient to be a basis of the linear world, or of the affine one: every set below is decided. A basis here is theirs, without eta: the set builds each bird itself, not a longer function that behaves the same.",
  "",
  ...worlds.flatMap((world) => worldLines(world)),
];

const codes = (texts: readonly string[]): readonly string[] => texts.map((text) => code(text));

export const basesSection = (bases: BasesStep): string => {
  const { bricks } = bases;
  return [
    "## 5. The bricks",
    "",
    `Bracket abstraction rebuilt ${String(bricks.rebuilt)} of ${String(bricks.birds)} birds from S, K and I. For the ${String(bricks.withShortest)} birds whose cheapest S-K expression was found (at most ${String(bricks.explored.maxCost)} bricks), abstraction costs ${String(bricks.abstractionCost)} bricks and the cheapest expressions ${String(bricks.shortestCost)}.`,
    "",
    `${String(bases.pairs)} pairs of birds up to size ${String(bases.poolSize)}; ${String(bases.ruledOut)} are proven not to be a basis (no bird that drops, or none that repeats). The others are ranked by the number of the ${String(bases.scoring.targets)} small birds they rebuild with at most ${String(bases.scoring.maxCost)} birds: {S, K} is number ${String(bases.rankOfSK)}.`,
    "",
    grid(["pair", "small birds rebuilt"])(
      bases.best.slice(0, 20).map((one) => [codes(one.birds).join(" + "), one.covered]),
    ),
    "",
    `Of the ${String(bases.proofsTried)} best pairs, ${String(bases.bases.length)} are proven to be a basis: they rebuild S and K (expressions of at most ${String(bases.proofLimits.maxCost)} birds). The others are not decided.`,
    "",
    grid(["pair", "sizes", "S", "K"])(
      bases.bases
        .slice(0, 60)
        .map((one) => [codes(one.birds).join(" + "), one.sizes.join(" + ")].concat(one.proofs)),
    ),
    "",
    `Single birds proven to be a basis: ${bases.singleBases.length === 0 ? "none found within the limits" : bases.singleBases.map((one) => one.birds.join("")).join(", ")}`,
    "",
    ...minimalLines(bases.minimal),
    "",
    ...worldsLines(bases.worlds),
  ].join("\n");
};
