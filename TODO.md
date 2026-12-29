# TODO

## Where we stopped

- 2026-10-13, branch `feat/maieutics`, **nothing committed**. `vp run ready` is green.
- Next action: the owner reworks `packages/maieutics/article.md` himself (a first pass in
  his voice is written; keep its numbers and code, the test guards them). It follows their outline
  (→ skill `maieutics`, "The article") and ends on the count and on the tern,
  `a => b => c => d => e => a(b(e))(c)(d)(e)`, the unnamed shape of `ifElse`. The first
  draft is in `.local/article-draft-1.md` (numbers, loops: for part 3).
- State of `packages/maieutics`: the engine, the campaign, `results/` from the last run
  (`--params 6 --leaves 7 --table-size 12 --pool-size 10 --core-size 8 --closed-size 12
  --threads 12`, 35 minutes), and `article.md`, a first draft the owner has not read.
- The exact test of Broda and Damas is in `src/exact.ts` (their theorems 3.7 and 4.4),
  `src/reach.ts` (a linear Diophantine system, decided with the Steinitz lemma) and
  `src/worlds.ts` (every set of 1, 2, 3 linear or affine birds of at most 4 parameters).
  `tests/exact.test.ts` holds the examples of the paper, and checks the equations against
  the paper's other criterion (string rewriting) on 7,360 sets.
- Three notions, one test file each: the primes (`src/primes.ts`, relative to the size), the
  atoms (`src/atoms.ts`, no measure), the minimal bases (`src/cores.ts`, every set of 1, 2, 3
  birds up to size 8: 506 bases of three, none smaller). `src/verify.ts` reduces every
  expression found a second time.
- The owner's rule: nothing arbitrary → skill `maieutics`, "What is proven and what is not".
- `tests/article.test.ts` runs the code of the article and rebuilds its sentences with a
  number from `results/`: after a campaign, it names the sentences to rewrite.
- The papers read, and what each gives → skill `maieutics`, "What others did". The owner's
  copies are in `raw/` (gitignored).
- `.local/results-size13/` holds a table at size 13 from a run that ran out of memory.
- `unary-js@0.1.0` is **not published**; npm still serves 0.0.7 (CommonJS, 2021).

## Later

- Publish 0.1.0 → skill `vp-local`, "A release". Breaking changes: `packages/lib/CHANGELOG.md`.
- Owner: the license is CC BY-NC 4.0, which Creative Commons does not recommend for software.
  Keep it or pick a software license (MIT, ...).
- The folds are stack-safe but quadratic: `tail` and `[...acc, x]` copy the list at each step.
  A linear `reduce` needs an index-based primitive in `xs.ts`.
- `flatten` recurses on the stack once per nesting level (not per item).
- A search by signature (the README announces it as an idea): none yet.
- More examples: LeetCode, Project Euler, Advent of Code. None started.
- `toFixed` rounds on the scaled value: on a tie it can differ from `Number.prototype.toFixed`
  (`toFixed(1)(1.45)` is `"1.5"`, the native one gives `"1.4"`).
- `origin/develop` and `chore/modernize` (local and remote) are merged in `main`: they can be
  deleted.
- maieutics: sets of four birds (`B C K W`) are not searched: `cores.ts` stops at three.
- maieutics: the worlds stop at 4 parameters (`WORLD_PARAMS` in `cores.ts`). At 5 the linear
  world has about 1,800 birds: pairs are cheap, trios need the identity fixed first.
- maieutics: the exact worlds are without eta, the 506 bases with eta. Compare them: which
  exact bases the search of `cores.ts` also finds, and which bases exist with eta only.
- maieutics: the inventory does not beat the reducer on small random programs (a product
  costs about as much to compute as to look up). Try it on programs with heavy reductions
  (arithmetic on Church numerals) before the article says anything about speed.
- maieutics: 46 of the 50 primes are "not built through birds up to size 12", not proven
  (the search is exhaustive within that limit). A proof needs an invariant per bird.
- maieutics: 291,563 sets of three birds are "not decided" by `cores.ts`. More proofs are in
  Statman, "On Translating Lambda Terms into Combinators; The Basis Problem", LICS 1986,
  pages 378-382: printed proceedings only, no copy on line → skill `maieutics`, "What others
  did".
- maieutics: `tests/bunder.test.ts` checks `closure` against Bunder 1996 (theorems 1 and 4).
  His theorem 5 (`B B' I K`, "potentially right maximal" terms) is not tested.
- maieutics: the atoms seem to stop outside "1 or 2 parameters, 1 or 2 leaves, and the cell
  3 × 3". Not proven beyond the cells searched.
- maieutics: "no proper combinator is a basis by itself" has no source yet: 124 of the 145
  birds up to size 8 are proven not to be one, 21 are not decided. Do not write it.
- maieutics: put the count of patterns (`Hidden.patterns`, `.local/patterns.ts`) in
  `vp run mine` and `results/corpus.md`, with a name for a pattern when a known bird has
  the same one in another order.
- maieutics: `vp run mine` reads 166 functions of this repo only. Read a larger corpus
  (which one is the owner's call: it is code from outside), then say in the article which
  unnamed bird real code uses most. Today: `a => b => c => d => a(c)(b(d))`, 3 times.
- maieutics: the census counts every bird up to 6 parameters and 7 leaves, but the table,
  the primes, the atoms and the bases stop at 12 symbols or less. Of the 68 birds hidden in
  the code, 48 are in the census and 19 are in the table.
- maieutics: the owner chooses the names the code of `article.md` uses (`share`, `quizzical`,
  `compose`, `flip`, `warble_later` are working names).
- maieutics: is the tern named somewhere? Searched: the five name tables (every order of
  its parameters) and Hoogle by type. `liftA3` for its strict sister is from memory: check.
- maieutics: nothing of `feat/maieutics` is committed. The owner decides when.
