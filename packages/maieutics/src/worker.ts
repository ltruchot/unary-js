import { parentPort } from "node:worker_threads";

import { runJob } from "./jobs.ts";
import type { Job } from "./jobs.ts";

// A worker thread of the campaign: it receives a job and answers with its result.
parentPort?.on("message", (job: Job) => {
  // No transfer list: the results are plain data, copied to the main thread.
  parentPort?.postMessage(runJob(job), []);
});
