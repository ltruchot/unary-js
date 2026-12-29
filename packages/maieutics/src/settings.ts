import { availableParallelism } from "node:os";
import { parseArgs } from "node:util";

import type { Settings } from "./campaign.ts";

// The settings of a campaign, from the command line: `vp run discover -- --table-size 13`.

const { values } = parseArgs({
  options: {
    threads: { type: "string", default: String(Math.max(1, availableParallelism() - 2)) },
    params: { type: "string", default: "5" },
    leaves: { type: "string", default: "7" },
    "table-size": { type: "string", default: "12" },
    "pool-size": { type: "string", default: "10" },
    "core-size": { type: "string", default: "8" },
    "closed-size": { type: "string", default: "12" },
    out: { type: "string", default: "results" },
  },
});

export const settings: Settings = {
  threads: Number(values.threads),
  params: Number(values.params),
  leaves: Number(values.leaves),
  tableSize: Number(values["table-size"]),
  poolSize: Number(values["pool-size"]),
  coreSize: Number(values["core-size"]),
  targetSize: 9,
  closedSize: Number(values["closed-size"]),
  budget: { steps: 300, nodes: 60 },
};

/** The directory the results are written to. */
export const { out } = values;
