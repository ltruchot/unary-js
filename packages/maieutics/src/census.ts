import { classify } from "./classify.ts";
import { close, count, forEachBody, isEtaReducible } from "./enumerate.ts";
import type { Cell } from "./enumerate.ts";
import { symbolsOf } from "./known.ts";

// The census of one cell of the enumeration: how many terms, how many survive eta, what
// they do to their arguments, and which of them the bird tables already name.

export interface CellJob extends Cell {
  readonly kind: "cell";
}

export interface CellResult extends Cell {
  readonly kind: "cell";
  /** The number of terms enumerated: it must be the number the formula gives. */
  readonly enumerated: number;
  readonly expected: number;
  /** The terms that eta reduces to a term of a smaller cell. */
  readonly etaReducible: number;
  /** The birds of the cell (beta-eta normal), by signature. */
  readonly bySignature: Readonly<Record<string, number>>;
  /** The number of distinct patterns among the birds that use every parameter. */
  readonly patterns: number;
  /** The symbols of the known birds found in the cell. */
  readonly known: readonly string[];
}

export const runCell = (job: CellJob): CellResult => {
  const bySignature: Record<string, number> = {};
  const patterns = new Set<string>();
  const known: string[] = [];
  let enumerated = 0;
  let etaReducible = 0;
  forEachBody(job)((body) => {
    enumerated += 1;
    if (isEtaReducible(body)) {
      etaReducible += 1;
      return;
    }
    const term = close(job.params)(body);
    const profile = classify(term);
    bySignature[profile.signature] = (bySignature[profile.signature] ?? 0) + 1;
    if (!profile.drops) {
      patterns.add(profile.pattern);
    }
    known.push(...symbolsOf(term));
  });
  return {
    kind: "cell",
    params: job.params,
    leaves: job.leaves,
    enumerated,
    expected: count(job),
    etaReducible,
    bySignature,
    patterns: patterns.size,
    known,
  };
};
