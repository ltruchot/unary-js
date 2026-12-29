// Small helpers. Callbacks take one argument here as everywhere in the repository, so the
// index of an item comes from `entries()`, and sorting goes through `sortBy`.

/** 0, 1, … count − 1. */
export const range = (count: number): readonly number[] => [
  ...Array.from({ length: count }).keys(),
];

export const sum = (values: readonly number[]): number => {
  let total = 0;
  for (const value of values) {
    total += value;
  }
  return total;
};

type Score<Item> = (item: Item) => number | string;

/** Sorts by the first score, then by the next ones when the items tie. Smallest first. */
export const sortBy =
  <Item>(scores: readonly Score<Item>[]) =>
  (items: readonly Item[]): Item[] =>
    // Array#toSorted calls its comparator with the two items: the one binary function here.
    // oxlint-disable-next-line max-params
    items.toSorted((one, other) => {
      for (const score of scores) {
        const left = score(one);
        const right = score(other);
        if (left !== right) {
          return left < right ? -1 : 1;
        }
      }
      return 0;
    });

/** The number of items of each group, by the name of the group. */
export const tally =
  <Item>(group: (item: Item) => string) =>
  (items: readonly Item[]): Record<string, number> => {
    const counts: Record<string, number> = {};
    for (const item of items) {
      counts[group(item)] = (counts[group(item)] ?? 0) + 1;
    }
    return counts;
  };
