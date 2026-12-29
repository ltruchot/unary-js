import birds from "../data/known-birds.json" with { type: "json" };
import { DEFAULT_BUDGET, normalize } from "./reduce.ts";
import { parseArrow, parseBirds } from "./syntax.ts";
import { isProper, key } from "./term.ts";
import type { Term } from "./term.ts";

// The birds of the published tables (data/known-birds.json), to compare with what the
// enumeration finds. A bird is looked up by the key of its beta-eta normal form.

export interface KnownBird {
  readonly symbol: string;
  readonly name: string;
  /** The definition, in arrow notation. */
  readonly js: string;
  /** An expression in other birds, as the tables give it. */
  readonly is?: string;
  readonly sources: readonly string[];
  readonly term: Term;
  /** The beta-eta normal form, when the term has one within the default budget. */
  readonly normal: Term | undefined;
  /** A proper combinator: parameters, then applications of them only. */
  readonly proper: boolean;
}

/** A row of data/known-birds.json. */
interface BirdRecord {
  readonly symbol: string;
  readonly name: string;
  readonly js: string;
  readonly is?: string;
  readonly sources: readonly string[];
}

const records: readonly BirdRecord[] = birds;

const read = (bird: BirdRecord): KnownBird => {
  const term = parseArrow(bird.js);
  const normal = normalize(DEFAULT_BUDGET)(term);
  return { ...bird, term, normal, proper: isProper(term) };
};

export const knownBirds: readonly KnownBird[] = records.map((bird) => read(bird));

const definitions = new Map(knownBirds.map((bird) => [bird.symbol, bird.term]));

/** Reads an expression of the tables, such as `B (B W) (B B C)`. */
export const parseKnown: (text: string) => Term = parseBirds((name) => definitions.get(name));

const byKey = new Map<string, string[]>();
for (const bird of knownBirds) {
  if (bird.normal !== undefined) {
    const symbols = byKey.get(key(bird.normal)) ?? [];
    symbols.push(bird.symbol);
    byKey.set(key(bird.normal), symbols);
  }
}

/** The symbols of the known birds with this normal form. */
export const symbolsOf = (term: Term): readonly string[] => byKey.get(key(term)) ?? [];

/** The first known symbol of a normal form, if it has one. */
export const nameOf = (term: Term): string | undefined => symbolsOf(term)[0];
