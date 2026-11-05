import { classify } from "./classify.ts";
import { isSumOf } from "./reach.ts";
import { peel } from "./term.ts";
import type { Term } from "./term.ts";
import { range } from "./util.ts";

// The exact test of Broda and Damas ("On combinatory complete sets of proper combinators",
// J. Functional Programming 7(6), 1997): is a finite set of linear birds a basis of the
// linear lambda calculus, is a finite set of affine birds a basis of the affine one? Their
// theorems 3.7 and 4.4 give conditions that are necessary and sufficient, so nothing is
// left undecided.
//
// A bird is linear when it uses each parameter once, affine when at most once. "Basis" is
// theirs: without eta. A set must hold the identity itself, not only build it.

/**
 * One line of the rules of a bird (their ψ): where a parameter sits in the body, and which
 * parameter it is. `left` is a path of 0 (the function) and 1 (the argument) from the root
 * of the body, or `undefined` when the parameter is not used. `zeros` is the number of
 * parameters after it: the rule reads `left ⇐ 0…01`.
 */
export interface Rule {
  readonly left: string | undefined;
  readonly zeros: number;
}

const positions =
  (path: string) =>
  (body: Term): readonly (readonly [number, string])[] => {
    if (body.tag === "var") {
      return [[body.index, path]];
    }
    if (body.tag === "lam") {
      throw new Error("Not a proper combinator: a lambda in the body.");
    }
    return [...positions(`${path}0`)(body.fn), ...positions(`${path}1`)(body.arg)];
  };

/** The rules of an affine bird, the last parameter first. */
export const rulesOf = (term: Term): readonly Rule[] => {
  const { params, body } = peel(term);
  const found = new Map(positions("")(body));
  return range(params).map((zeros) => ({ left: found.get(zeros), zeros }));
};

const count =
  (digit: string) =>
  (path: string): number =>
    path.split(digit).length - 1;

const zerosIn = count("0");
const onesIn = count("1");

const isUsed = (rule: Rule): rule is Rule & { readonly left: string } => rule.left !== undefined;

/** A rule `left ⇐ 1`: the place of the last parameter. */
const ofLast = (rule: Rule): rule is Rule & { readonly left: string } =>
  isUsed(rule) && rule.zeros === 0;

interface Reading {
  readonly rules: readonly Rule[];
  readonly groups: boolean;
  readonly drops: boolean;
  /** A selector gives back one of its parameters. */
  readonly selector: boolean;
  /** Linear, or affine. */
  readonly linear: boolean;
  readonly affine: boolean;
}

const read = (term: Term): Reading => {
  const profile = classify(term);
  return {
    rules: rulesOf(term),
    groups: profile.groups,
    drops: profile.drops,
    selector: profile.leaves === 1,
    linear: profile.uses.every((used) => used === 1),
    affine: profile.uses.every((used) => used <= 1),
  };
};

/** Conditions 3 and 4 of theorem 3.7, which are 5 and 6 of theorem 4.4. */
const hasBothPlaces = (rules: readonly Rule[]): boolean => {
  const last = rules.filter((rule) => ofLast(rule));
  return (
    last.some((rule) => rule.left.length > 1 && rule.left.endsWith("1")) &&
    last.some((rule) => rule.left.includes("0"))
  );
};

/**
 * Theorem 3.7: a finite set of linear birds is a basis of the linear lambda calculus if and
 * only if it holds I, a bird with parentheses, a rule `α1 ⇐ 1`, a rule `γ ⇐ 1` with a 0 in
 * `γ`, and its equation `Σ pi xi = 1` has a solution in natural numbers.
 */
export const isLinearBasis = (birds: readonly Term[]): boolean => {
  const readings = birds.map((bird) => read(bird));
  const rules = readings.flatMap((reading) => reading.rules).filter((rule) => isUsed(rule));
  return (
    readings.every((reading) => reading.linear) &&
    readings.some((reading) => reading.selector) &&
    readings.some((reading) => reading.groups) &&
    hasBothPlaces(rules) &&
    isSumOf(rules.map((rule) => [zerosIn(rule.left) - rule.zeros]))([1])
  );
};

/** A rule `0…01 ⇐ 0…01`: the equation eq of definition 4.2. */
const isStraight = (rule: Rule & { readonly left: string }): boolean => /^0*1$/u.test(rule.left);

/** A rule `α1 ⇐ β` with a 1 in `α`: the unknowns x of definition 4.2. */
const isMarked = (rule: Rule & { readonly left: string }): boolean =>
  rule.left.endsWith("1") && onesIn(rule.left) > 1;

/** The steps of the system Eq of definition 4.2, the rules marked x apart. */
const steps = (
  readings: readonly Reading[],
): { readonly marked: readonly number[][]; readonly others: readonly number[][] } => {
  const plain = readings
    .filter((reading) => !reading.selector)
    .flatMap((reading) => reading.rules)
    .filter((rule) => isUsed(rule));
  const selectors = readings
    .filter((reading) => reading.selector)
    .flatMap((reading) => reading.rules)
    .filter((rule) => isUsed(rule));
  return {
    marked: plain
      .filter((rule) => isMarked(rule))
      .map((rule) => [zerosIn(rule.left) - rule.zeros, onesIn(rule.left) - 1]),
    others: [
      ...plain
        .filter((rule) => !isMarked(rule))
        .map((rule) => [zerosIn(rule.left) - rule.zeros, onesIn(rule.left) - 1]),
      ...selectors.map((rule) => [-rule.zeros, -1]),
    ],
  };
};

/** Condition 7 of theorem 4.4: eq has a solution, or Eq has one that uses a marked rule. */
const hasSolution = (readings: readonly Reading[]): boolean => {
  const used = readings.flatMap((reading) => reading.rules).filter((rule) => isUsed(rule));
  const straight = used
    .filter((rule) => isStraight(rule))
    .map((rule) => [zerosIn(rule.left) - rule.zeros]);
  const { marked, others } = steps(readings);
  const all = [...marked, ...others];
  return (
    isSumOf(straight)([1]) ||
    // One marked rule is used at least once: take it out of the target.
    marked.some(([zeros = 0, ones = 0]) => isSumOf(all)([1 - zeros, -ones]))
  );
};

/**
 * Theorem 4.4: a finite set of affine birds is a basis of the affine lambda calculus if and
 * only if it holds a selector, a bird with parentheses, a bird that drops an argument, a
 * rule `0α ⇐ 1` unless a selector gives back its last parameter, the two rules of theorem
 * 3.7, and its equations have a solution.
 */
export const isAffineBasis = (birds: readonly Term[]): boolean => {
  const readings = birds.map((bird) => read(bird));
  const rules = readings.flatMap((reading) => reading.rules).filter((rule) => isUsed(rule));
  const last = rules.filter((rule) => ofLast(rule));
  return (
    readings.every((reading) => reading.affine) &&
    readings.some((reading) => reading.selector) &&
    readings.some((reading) => reading.groups) &&
    readings.some((reading) => reading.drops) &&
    last.some((rule) => rule.left === "" || rule.left.startsWith("0")) &&
    hasBothPlaces(rules) &&
    hasSolution(readings)
  );
};
