import { once } from "node:events";
import { Worker } from "node:worker_threads";

import type { Job, Results } from "./jobs.ts";
import { range } from "./util.ts";

// Runs jobs on worker threads. The results come back in the order of the jobs, whatever
// the order the workers finish in: the campaign gives the same files on every run.

export interface PoolOptions<J extends Job> {
  readonly jobs: readonly J[];
  readonly threads: number;
}

export const runJobs = async <J extends Job>(
  options: PoolOptions<J>,
): Promise<Results[J["kind"]][]> => {
  const results: Results[J["kind"]][] = [];
  let next = 0;
  const work = async (): Promise<void> => {
    const worker = new Worker(new URL("worker.ts", import.meta.url));
    let current = -1;
    // Registered before any `once`, so a result is stored before the wait for it ends.
    worker.on("message", (result: Results[J["kind"]]) => {
      results[current] = result;
    });
    /** Takes the next job, waits for its result, and starts again until no job is left. */
    const drain = async (): Promise<void> => {
      current = next;
      const job = options.jobs[current];
      if (job === undefined) {
        return;
      }
      next += 1;
      // No transfer list: a job is plain data, copied to the worker.
      worker.postMessage(job, []);
      // `once` rejects if the worker emits "error" first.
      await once(worker, "message");
      await drain();
    };
    try {
      await drain();
    } finally {
      await worker.terminate();
    }
  };
  const threads = Math.max(1, Math.min(options.threads, options.jobs.length));
  await Promise.all(range(threads).map(() => work()));
  return results;
};
