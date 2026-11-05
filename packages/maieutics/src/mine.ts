import { readdirSync, readFileSync, statSync } from "node:fs";
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { parseArgs } from "node:util";

import { corpusMarkdown, corpusOf, placedIn } from "./corpus.ts";
import { readSource } from "./hidden.ts";
import { sum } from "./util.ts";

// The birds hidden in real code: `vp run mine`, or `node src/mine.ts <directory>…`. It reads
// every function of the TypeScript files of the directories (the tests are left out), and
// writes results/corpus.json and results/corpus.md. The same sources give the same files.

const { values, positionals } = parseArgs({
  options: { out: { type: "string", default: "results" } },
  allowPositionals: true,
});

const isSource = (path: string): boolean =>
  path.endsWith(".ts") && !path.endsWith(".test.ts") && !path.endsWith(".d.ts");

const filesOf = (directory: string): readonly string[] =>
  readdirSync(directory)
    .toSorted()
    .flatMap((name) => {
      const path = join(directory, name);
      return statSync(path).isDirectory() ? filesOf(path) : [path].filter((one) => isSource(one));
    });

const files = positionals.flatMap((directory) => filesOf(directory));
const readings = files.map((path) => {
  const { found, skipped } = readSource(readFileSync(path, "utf8"));
  return { sightings: found.map((hidden) => placedIn(path)(hidden)), skipped };
});
const corpus = corpusOf({
  directories: positionals,
  files: files.length,
  skipped: sum(readings.map((reading) => reading.skipped)),
  sightings: readings.flatMap((reading) => reading.sightings),
});

await mkdir(values.out, { recursive: true });
await writeFile(`${values.out}/corpus.json`, `${JSON.stringify(corpus, undefined, 1)}\n`);
await writeFile(`${values.out}/corpus.md`, corpusMarkdown(corpus));
console.log(
  `${String(corpus.functions)} functions, ${String(corpus.birds)} birds, ${String(corpus.named)} named → ${values.out}/corpus.md`,
);
