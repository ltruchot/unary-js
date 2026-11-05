# The birds hidden in real code

Read: 22 files of `../lib/src`, `../unary-hackerrank/src`. A function `a => b => body` is read as a tree of calls; what is not one of its parameters (a name from outside, a literal, an operator) is a hole, and the holes come first, in the order they appear. The result is the shape of the code, as a bird.

168 functions read (15 left out: a block for a body, or a parameter that is not one name). They hide 68 distinct birds; 18 have a name, and 108 of the 168 functions hide one of those.

The birds hidden more than once (18); the others are in corpus.json:

| functions | bird | definition | size | effects | an example |
| --- | --- | --- | --- | --- | --- |
| 27 | I | `a => a` | 2 | I | `any.ts identity: <T>(a: T): T => a` |
| 19 | K | `a => b => a` | 3 | K | `boolean.ts t: () => true` |
| 17 | C | `a => b => c => a(c)(b)` | 8 | C | `any.ts equals: <T>(a: T) => (b: T): boolean => b === a` |
| 7 | B | `a => b => c => a(b(c))` | 8 | B | `effect_misc.ts forEach: <T>(f: (a: T) => unknown): ((xs: readonly T[]) => T[]) => safeY1<r` |
| 7 | B1 | `a => b => c => d => a(b(c)(d))` | 11 | B | `boolean.ts nand: (b1) => (b2) => not(and(b1)(b2))` |
| 6 | D | `a => b => c => d => a(b)(c(d))` | 11 | B | `effect_misc.ts (inner): (self) => uncons<Step<T[]>>(() => [])<T>((x) => (rest) => applyTo(` |
| 5 | jalt | `a => b => c => a(b)` | 6 | K | `effect_misc.ts (inner): () => self(rest)` |
| 5 | C' | `a => b => c => d => a(b(d))(c)` | 11 | BC | `format_misc.ts cutIndex: (precision: number): ((digits: readonly string[]) => number) => c` |
| 4 | Φ | `a => b => c => d => a(b(d))(c(d))` | 13 | BCW | `pair_misc.ts isBalancedPair: <T>(a: Readonly<Pair<T>>): boolean => equals(left(a))(right(a` |
| 3 | G, reordered | `a => b => c => d => a(c)(b(d))` | 11 | BC | `boolean.ts without: (b1) => (b2) => and(b1)(not(b2))` |
| 3 | C', reordered | `a => b => c => d => e => a(b(e))(c)(d)` | 14 | BC | `boolean.ts xor3: (b1) => (b2) => ifElse<boolean>(() => b1)(not)(identity)(b2)` |
| 3 | D2, reordered | `a => b => c => d => e => f => a(b(f))(c(e))(d)` | 17 | BC | `xs_misc.ts (inner): (acc) => (cur) => (i) => unless<T[]>(() => or(lt(i1)(i))(gte(i2)(i)))(` |
| 2 | jalt' | `a => b => c => d => a(b)(c)` | 9 | K | `safe.ts (inner): () => rf(self)(a)` |
| 2 | B1, reordered | `a => b => c => d => a(b(d)(c))` | 11 | BC | `misc.ts (inner): (char): Parts => [ done, strConcat(char)(current), ]` |
| 2 | E | `a => b => c => d => e => a(b)(c(d)(e))` | 14 | B | `xs_misc.ts slice: (i1: number) => (i2: number) => <T>(xs: readonly T[]): T[] => reduceInde` |
| 2 | Φ, reordered | `a => b => c => d => e => a(b(e))(c(e))(d)` | 16 | BCW | `format_misc.ts toFixed: (precision: number) => (n: number): string => ifElse(isFixable(pre` |
| 2 |  | `a => b => c => d => e => f => a(b(c)(d))(e(f))` | 17 | B | `string_misc.ts (inner): (self) => unless<string>(isPadded(c)(n))((s) => self(strConcat(c)(` |
| 2 |  | `a => b => c => d => e => f => g => a(b(c)(d))(e(f)(d))` | 20 | BKW | `xs_misc.ts (inner): () => or(lt(i1)(i))(gte(i2)(i))` |
