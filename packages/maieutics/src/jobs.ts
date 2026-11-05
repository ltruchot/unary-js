import { runRows } from "./algebra.ts";
import type { RowsJob, RowsResult } from "./algebra.ts";
import { runBases } from "./bases.ts";
import type { BasesJob, BasesResult } from "./bases.ts";
import { runClosed } from "./beyond.ts";
import type { ClosedJob, ClosedResult } from "./beyond.ts";
import { runCell } from "./census.ts";
import type { CellJob, CellResult } from "./census.ts";

// The units of work of the campaign. A job is plain data and its result too, so a worker
// thread can run it; the tests run the same jobs in the main thread.

export type Job = BasesJob | CellJob | ClosedJob | RowsJob;

export interface Results {
  readonly bases: BasesResult;
  readonly cell: CellResult;
  readonly closed: ClosedResult;
  readonly rows: RowsResult;
}

export const runJob = (job: Job): Results[Job["kind"]] => {
  if (job.kind === "bases") {
    return runBases(job);
  }
  if (job.kind === "cell") {
    return runCell(job);
  }
  if (job.kind === "closed") {
    return runClosed(job);
  }
  return runRows(job);
};
