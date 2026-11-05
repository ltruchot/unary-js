import { findAtoms } from "./atoms.ts";
import type { Atoms } from "./atoms.ts";
import { findPrimes } from "./primes.ts";
import type { Primes } from "./primes.ts";
import type { Budget } from "./reduce.ts";

// The two searches of the birds that simpler birds do not build, for the campaign.

export interface Sieves {
  /** The birds that smaller birds do not build. */
  readonly primes: Primes;
  /** The birds that the birds with no more parameters and no more leaves do not build. */
  readonly atoms: Atoms;
}

/** The searches go through the birds up to this size at most. */
const THROUGH = 12;

export const sieves = (settings: {
  readonly tableSize: number;
  readonly poolSize: number;
  readonly budget: Budget;
}): Sieves => {
  const through = Math.min(settings.tableSize, THROUGH);
  return {
    primes: findPrimes({ through, budget: settings.budget }),
    atoms: findAtoms({ through, upTo: settings.poolSize, budget: settings.budget }),
  };
};
