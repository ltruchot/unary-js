/** Returns its argument. */
export const identity = <T>(a: T): T => a;

/** Strict equality (`===`), data last: `equals(a)(b)` is `b === a`. */
export const equals =
  <T>(a: T) =>
  (b: T): boolean =>
    b === a;

/** Picks one of two values: the conditional operator, as a function. */
const choose =
  (cond: boolean) =>
  <F>(yes: F) =>
  (no: F): F =>
    cond ? yes : no;

/**
 * The tern: `tern(pick)(test)(f)(g)(a)` is `pick(test(a))(f)(g)(a)`. It picks one of the two
 * functions, then gives it the value: the function not picked is not called.
 */
const tern =
  <T, F, A, R>(pick: (t: T) => (f: F) => (g: F) => (a: A) => R) =>
  (test: (a: A) => T) =>
  (f: F) =>
  (g: F) =>
  (a: A): R =>
    pick(test(a))(f)(g)(a);

/** `ifElse(cond)(f)(g)(a)` is `f(a)` when `cond(a)` holds, `g(a)` otherwise. */
export const ifElse =
  <A>(cond: (a: A) => boolean) =>
  <B>(f: (a: A) => B) =>
  <C>(g: (a: A) => C): ((a: A) => B | C) =>
    tern<boolean, (a: A) => B | C, A, B | C>(choose)(cond)(f)(g);

/** `unless(cond)(f)(a)` is `a` when `cond(a)` holds, `f(a)` otherwise. */
export const unless =
  <A>(cond: (a: A) => boolean) =>
  <B>(f: (a: A) => B): ((a: A) => A | B) =>
    ifElse(cond)(identity<A>)(f);

/** `where(cond)(f)(a)` is `f(a)` when `cond(a)` holds, `a` otherwise (Ramda calls it `when`). */
export const where =
  <A>(cond: (a: A) => boolean) =>
  <B>(f: (a: A) => B): ((a: A) => A | B) =>
    ifElse(cond)(f)(identity<A>);
