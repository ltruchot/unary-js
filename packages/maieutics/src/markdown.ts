// The Markdown of results/summary.md: a table, a piece of code.

type Cell = number | string | undefined;

const line = (cells: readonly Cell[]): string =>
  `| ${cells.map((cell) => String(cell ?? "")).join(" | ")} |`;

export const grid =
  (head: readonly string[]) =>
  (rows: readonly (readonly Cell[])[]): string =>
    [line(head), line(head.map(() => "---")), ...rows.map((cells) => line(cells))].join("\n");

export const code = (text: string): string => `\`${text}\``;
