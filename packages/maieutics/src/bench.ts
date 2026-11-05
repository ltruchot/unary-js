import type { Settings } from "./campaign.ts";
import { Inventory, randomProgram, randomSource } from "./inventory.ts";
import { key } from "./term.ts";
import type { Term } from "./term.ts";
import { range } from "./util.ts";

// The step of the campaign about the inventory: the same random programs reduced by the
// reducer alone and with the table, to check that they agree and to time both.

export interface InventoryReport {
  readonly maxSize: number;
  readonly birds: number;
  /** The products of two birds of the grid: the table before any program runs. */
  readonly products: number;
  readonly programs: number;
  /** The programs that have a normal form within the budget. */
  readonly normalized: number;
  readonly sameResults: boolean;
  /** The normal forms and the products in the table after the programs ran. */
  readonly learned: { readonly terms: number; readonly products: number };
}

export interface Timings {
  readonly reducer: number;
  readonly warming: number;
  readonly firstPass: number;
  readonly secondPass: number;
}

const PROGRAMS = 20_000;
const SEED = 2020;
const MIN_LEAVES = 4;
const MORE_LEAVES = 12;

interface Timed<Result> {
  readonly result: Result;
  readonly ms: number;
}

const timed = <Result>(run: () => Result): Timed<Result> => {
  const before = performance.now();
  const result = run();
  return { result, ms: Math.round(performance.now() - before) };
};

type Normal = Term | undefined;

/** Does the table give the normal form the reducer gives, whenever the reducer gives one? */
const agree =
  (plain: readonly Normal[]) =>
  (others: readonly Normal[]): boolean =>
    [...plain.entries()].every(([rank, one]) => {
      const other = others[rank];
      return one === undefined || (other !== undefined && key(one) === key(other));
    });

export const inventoryReport = (
  settings: Settings,
): { readonly report: InventoryReport; readonly timings: Timings } => {
  const inventory = new Inventory({ maxSize: settings.targetSize, budget: settings.budget });
  const next = randomSource(SEED);
  const birds = inventory.grid.birds.length;
  const programs = range(PROGRAMS).map(() =>
    randomProgram({ leaves: MIN_LEAVES + next(MORE_LEAVES), birds, next }),
  );
  const plain = timed(() => programs.map((program) => inventory.evaluatePlain(program)));
  const warming = timed(() => inventory.warm().counts);
  const first = timed(() => programs.map((program) => inventory.evaluate(program)));
  const second = timed(() => programs.map((program) => inventory.evaluate(program)));
  return {
    report: {
      maxSize: settings.targetSize,
      birds,
      products: warming.result.products,
      programs: PROGRAMS,
      normalized: plain.result.filter((one) => one !== undefined).length,
      sameResults: agree(plain.result)(first.result) && agree(plain.result)(second.result),
      learned: inventory.counts,
    },
    timings: { reducer: plain.ms, warming: warming.ms, firstPass: first.ms, secondPass: second.ms },
  };
};
