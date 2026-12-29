import { mkdir, writeFile } from "node:fs/promises";

import { knownReport } from "./analysis.ts";
import { inventoryReport } from "./bench.ts";
import { beyond, census, table } from "./campaign.ts";
import { basesStep } from "./cores.ts";
import { beyondReport, familiesReport } from "./more-reports.ts";
import { summarize } from "./report.ts";
import { out, settings } from "./settings.ts";
import { tableReport } from "./table-report.ts";
import { birdsReport } from "./unnamed.ts";

// The campaign: `vp run discover`. It writes results/*.json and results/summary.md, and the
// same settings give the same files. Timings go to the terminal only: they change.

const started = performance.now();

const log = (text: string): void => {
  const seconds = Math.round((performance.now() - started) / 1000);
  console.log(`[${String(seconds).padStart(4)}s] ${text}`);
};

const save =
  (name: string) =>
  async <Data>(data: Data): Promise<Data> => {
    await mkdir(out, { recursive: true });
    await writeFile(`${out}/${name}`, `${JSON.stringify(data, undefined, 1)}\n`);
    return data;
  };

log(`census: ${String(settings.params)} parameters × ${String(settings.leaves)} leaves`);
const cells = await save("census.json")(await census(settings));
const known = await save("known.json")(knownReport(settings.budget)(cells));

log(`application table: birds up to size ${String(settings.tableSize)}`);
const products = await table(settings);
const tableSummary = await save("table.json")(tableReport(products));

log("families");
const families = await save("families.json")(familiesReport(settings.budget)(settings.poolSize));

log("bases");
const bases = await save("bases.json")(await basesStep(settings));

log("birds without a name");
const birds = await save("birds.json")(await birdsReport(settings)(products));

log(`closed terms up to size ${String(settings.closedSize)}`);
const closed = await save("beyond.json")(beyondReport(await beyond(settings)));

log("inventory");
const { report: inventory, timings } = inventoryReport(settings);
await save("inventory.json")(inventory);
log(
  `inventory: reducer ${String(timings.reducer)} ms; table built in ${String(timings.warming)} ms; ` +
    `with the table ${String(timings.firstPass)} ms, then ${String(timings.secondPass)} ms`,
);

await writeFile(
  `${out}/summary.md`,
  summarize({
    settings,
    cells,
    known,
    table: tableSummary,
    families,
    bases,
    birds,
    beyond: closed,
    inventory,
  }),
);
log("done");
