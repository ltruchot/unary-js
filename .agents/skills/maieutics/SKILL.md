---
name: maieutics
description: The exhaustive inventory of the curried unary functions (combinator birds) in packages/maieutics - the engine, the campaign (`vp run discover`), its results and the article "Maieutics of computers 2/3". Use before touching packages/maieutics, before running or reading a campaign, and before writing a sentence of the article.
paths:
  - "packages/maieutics/**"
---

# Maieutics

`packages/maieutics` enumerates every function of the form `a => b => c => body`, removes the
equivalent ones, and looks at what is left. The article `packages/maieutics/article.md` tells it;
every number in it comes from `packages/maieutics/results/`.

## Vocabulary

- **Proper combinator**: parameters, then a body made only of applications of them
  (`a => b => c => a(c)(b(c))`). It is already in beta normal form: nothing to reduce.
- **Bird**: a proper combinator in beta-eta normal form. Eta is the only equivalence to remove:
  `a => b => a(b)` is `a => a`. Two distinct birds are different functions (Böhm's theorem).
- **Cell**: the terms with `params` parameters and `leaves` variable occurrences. There are
  `params^leaves × Catalan(leaves − 1)` of them; the census checks that number.
- **Size** of a bird: its number of nodes, `params + 2 × leaves − 1`. A **grid** is every bird
  up to a size, in one fixed order (size, parameters, key). The **id** of a bird is its rank,
  and it is the same in every larger grid.
- **Signature**: the effects of a bird among B (groups), C (reorders), K (drops), W (repeats).
- **Shape**: a bird with its parameters put in the order they are first used. Birds of one
  shape differ only by the order of their arguments (`T` has the shape of `I`, `Q` of `B`). The
  bird that stands for a shape is the shape itself, unless only another member has a name (`S`).
- **Prime**: a bird that the strictly smaller birds do not build, by any expression, not
  only as a product X(Y). It depends on the measure (the size): the atom does not.
- **Below**: a bird is below another when it has no more parameters and no more leaves, and
  fewer of one. A partial order, the same for every measure that grows with both.
- **Atom**: a bird that the birds below it do not build. No measure in it: a bird that is
  not an atom is composite for every measure, and every prime is an atom. There are atoms
  of every size (every bird of one parameter, the `K` of n parameters).
- **Basis**: a set of birds that rebuilds every other one. Proven here by rebuilding S and K.
  **Minimal** when no part of it is a basis: no measure either.

## The engine

| File                                 | Does                                                            |
| ------------------------------------ | --------------------------------------------------------------- |
| `term.ts`, `syntax.ts`               | de Bruijn terms; arrow notation and lambda notation, both ways  |
| `machine.ts`, `reduce.ts`            | `normalize` (Krivine machine, fast) and `trace` (step by step)  |
| `enumerate.ts`, `grid.ts`            | the cells, the grid                                             |
| `classify.ts`, `census.ts`           | the signature of a bird; the census of a cell                   |
| `known.ts`, `data/known-birds.json`  | the birds of the published tables, one source per row           |
| `derive.ts`, `bases.ts`, `bricks.ts` | what a set of birds rebuilds; the search for bases              |
| `abstraction.ts`                     | bracket abstraction: any term from S, K and I                   |
| `algebra.ts`, `tally.ts`             | the application table X(Y), the compositions, the primes        |
| `codes.ts`, `makers.ts`              | the codes of the table; the pair of birds that makes a bird     |
| `shapes.ts`                          | the shape of a bird, the bird that stands for it                |
| `primes.ts`, `atoms.ts`, `sieves.ts` | what smaller birds, or the birds below, do not build            |
| `cores.ts`                           | every set of 1, 2, 3 birds: the smallest bases                  |
| `exact.ts`, `reach.ts`, `worlds.ts`  | the exact test of Broda and Damas; the linear and affine worlds |
| `hidden.ts`, `corpus.ts`, `mine.ts`  | the bird hidden in each function of real code (`vp run mine`)   |
| `reorder.ts`                         | the named birds a bird is, with its parameters in another order |
| `verify.ts`                          | every expression found, reduced again by the other reducer      |
| `markdown.ts`, `*-report.ts`         | the sections of results/summary.md                              |
| `families.ts`                        | X, G(X), G(G(X))…                                               |
| `beyond.ts`                          | every closed lambda term of a size, lambdas anywhere            |
| `inventory.ts`, `bench.ts`           | the table of products as a cache for reducing programs          |
| `jobs.ts`, `pool.ts`, `worker.ts`    | the jobs and the worker threads                                 |
| `campaign.ts`, `discover.ts`         | the campaign; `*-report.ts`, `report.ts` write its files        |

## A campaign

- `vp -C packages/maieutics run discover` (or `node src/discover.ts` in the package) writes `results/*.json`
  and `results/summary.md`. Options: `--params`, `--leaves`, `--table-size`, `--pool-size`,
  `--core-size`, `--closed-size`, `--threads`, `--out`. It is not part of `vp run ready`: it runs for minutes.
- The reference run: `--params 6 --leaves 7 --table-size 12 --pool-size 10 --closed-size 12
  --threads 12`, 18 minutes (census 100 s, table 70 s, bases 14 min). With `--table-size 13`
  on 30 threads the table takes 16 minutes and the step "bases" runs out of memory (the
  process is killed, no error text): lower `--threads` before anything else.
- Read `results/summary.md` first; the JSON files hold the same data, complete.
- The same settings give the same files: jobs are merged in the order they were built, and
  timings go to the terminal only. Check it with a second run and `git diff results/`.
- Try a change on small bounds first, in `.local/`:
  `node src/discover.ts --params 3 --leaves 4 --table-size 8 --pool-size 8 --closed-size 8 --out ../../.local/results-tiny`.

## The birds hidden in real code

- `vp -C packages/maieutics run mine` reads `packages/lib/src` and
  `packages/unary-hackerrank/src` and writes `results/corpus.json` and `results/corpus.md`.
  Seconds, not part of the campaign. Other code: `node src/mine.ts <directory>… --out <dir>`.
- The reading (`hidden.ts`): a function `a => b => body` is a tree of calls; what is not a
  parameter is a hole; the holes come first, in the order they appear; eta is applied. The
  order of the holes is a convention: another one gives the same bird with its first
  parameters exchanged. An operator or a literal structure is one hole applied to the
  parameters and the calls it holds; an inner function, one hole applied to the parameters
  it holds.
- A function with a block for a body or a destructured parameter is left out, and counted.
- The parser is `parseSync` of `vite` (`parseAst` is deprecated: `typescript(no-deprecated)`).
- Result on this repo: no unnamed bird comes back often. Of the 50 unnamed hidden birds, 14
  are a named bird with its parameters in another order (`.local/disguise.ts`), and the 36
  others are seen once, two of them twice (the same code written twice).
- `Hidden.patterns` holds the pattern of each whole call inside a function (names numbered
  in the order they appear; `f(x)` inside `f(x)(y)` is not a call). Counted on this repo by
  `.local/patterns.ts`, not yet by `vp run mine`: 316 calls, 53 patterns. The birds the
  article names (`a(a(b))`, `a(b)(a)`, `a(a)(a)`), the warbler and the mockingbird appear
  in none: typed code does not apply a function to itself. The unnamed pattern that carries
  meaning is `a(b(c))(d(c))(e(c))`, the shape of `ifElse` and `matchNested`.
- The bird for the end of the article, "the tern" (the owner's choice of name):
  `a => b => c => d => e => a(b(e))(c)(d)(e)`, which picks a function, then applies it.
  5 parameters, 6 leaves, size 16, effects BCW. Checked: no named bird in any of the 120
  orders of its parameters; not built by 3 named birds, nor by 7 of `I K M T W B C S`; Hoogle
  (Stackage) has no function of its type. Its use with a boolean has names: `ifElse`
  (Ramda, this library), `select` (Haskell, package `cond`). The library writes `ifElse`
  with it: `tern` and `choose` in `packages/lib/src/any.ts`, both private.
  Its strict sister `a(b(e))(c(e))(d(e))` computes both branches and is `liftA3` in Haskell.
- The corpus is one author's code, 166 functions: it says what this library uses, not what
  programmers use. A larger corpus is the open step.

## The article

- `article.md` follows part 1: first person, short sections, arrow functions, the names of
  part 1 (`identity`, `left`, `self_apply`, `partial`, `store`). "Function", not "bird" or
  "combinator", until the article introduces the word.
- The owner's outline, in this order: a note that LLMs arrived since part 1 and that the
  method stays naive (brute force first, compare with what exists after); how far the
  generation went and why it is right; the known birds found again; the many others, and
  the kinds of reduction that exclude them; the new birds, with a focus on one (its
  properties, why nobody put it forward, where it could serve, a plain combinator name, a
  bird name). Numbers and loops are kept for part 3.
- The voice is the owner's, from part 1: he talks to the reader ("Do you feel a bit
  overwhelmed?", "Courage!"), jokes, exclaims; the computer is a character ("he", "the
  monster"); the thread is "discovered, not invented" and the promise "let him name his own
  stuff and teach him if we know an equivalent". Proofs and reserves go in "For the
  skeptics", at the end. The owner reworks the text himself: keep the numbers and the code
  right, and leave the prose to him.
- A bird is "without a name" only against `data/known-birds.json`. Before the article calls
  one new, search the name tables again, and write "I did not find it", never "new".
  `a => b => a(a)` was a working "new bird" and is the crossed konstant mocker.
- The end of the article, agreed with the owner: the count (listed, removed by eta, named,
  not made of smaller ones, unnamed), then the tern, the unnamed shape of `ifElse`. The 29
  unnamed primes are curiosities: 20 have an unused parameter, 3 are a named bird with its
  arguments exchanged, 6 are four shapes (`cuckoo`, `pigeon`, `lyrebird` and its twin; these
  names are mine, not confirmed), which are `W B`, `W C`, `W M` and are not in typed code.
  The owner's view: a bird with an unused parameter is a recipe, not a discovery.
- A sentence of `tests/article.test.ts` must be on one line of `article.md`, or hold its
  `\n`.
- Medium: each block of code and each table of `article.md` is a public gist of `ltruchot`
  (`maieutics-2-*.js`, `*.md`), pasted as a link that Medium embeds. From the repository
  root, `python3 packages/maieutics/medium/build.py` cuts the blocks into `medium/gists/` and
  runs them, `python3 packages/maieutics/medium/to_page.py` writes the page to paste
  (`.local/maieutics-2-medium.html`), `medium/urls.json` holds the 12 gist links. A block changed in the article is
  changed in its gist too: `gh gist edit <id> <file>`.
- A block of code is JavaScript that runs alone: it declares what it uses, and each
  `log(x); // y` prints `y`. `tests/article.test.ts` runs it with `log` only.
- A sentence with a number is rebuilt in `tests/article.test.ts` from `results/`: add the
  sentence there when you add the number.
- Trap: two functions equal by eta do not print the same in JavaScript. The `K` built from
  three bricks is `a => b => c => d => a(c)(d)`: `left(shout)(g)("x")` prints a function.
  Show it on a function of two arguments.

## What is proven and what is not

- No definition may depend on a choice the reader could make otherwise. A size is allowed
  as the limit of a search, stated next to the result, never inside a definition. The
  prime is the one notion that breaks this, and the report says so next to the atoms.
- Every expression a search finds is built again from the birds of its base and reduced by
  `trace` (`verify.ts`): the reports give "confirmed n of n". A new search must do the same.

- A term found by `closure` is proven derivable: its expression is in the table. A term not
  found is "not found within these limits" (`maxCost`, `maxEntries`, the budget), never
  "not derivable". The reports say which.
- `closure` explores only expressions whose sub-expressions all have a normal form within the
  budget. A cheaper expression that goes through a term without normal form is not seen.
- `closure` with `keep` (the search of the primes) uses only the normal forms that are birds
  of a grid. It ends by saturation (`saturated`): within that limit nothing is left untried.
  "Prime" is still "not built through birds up to that size", except the four primes an
  invariant proves (`I`, `K`, `Ki`, `M`).
- `normalize` returns `undefined` when the budget runs out: "not decided", not "no normal form".
  Only `trace` proves a loop, when a term comes back.
- Four theorems are proofs that a set is not a basis, and `cores.ts` (`isEligible`) uses them:
  no bird drops an argument, none repeats one, none has parentheses (Craig), none has three
  parameters (Statman). `eligiblePairs` uses the first two.
- A basis here is a basis with eta. Without eta a basis must hold a selector (Craig).
- In the linear and affine worlds (`worlds.ts`) every set is decided, by a theorem, without
  eta. `isSumOf` (`reach.ts`) is a decision, not a search to a guessed bound: the Steinitz
  lemma bounds the walk. Its "no" is as sure as its "yes".
- A derivation can be long where the theorem says "basis": `Ki` and
  `a => b => c => d => c(b(d)(a))` build K with 10 birds, and B and C were not found with
  335,000 normal forms. Check an exact test against the paper's other criterion (the
  rewriting of `tests/rewriting.ts`), not against the search of `cores.ts`.
- A sentence of the article about all birds, and not about the grid, needs a source or a proof.

## What others did (searched and read 2026-10-12)

The texts read are in `.local/papers/` (gitignored). Read in full or by targeted search:
A paper outside arXiv: `curl` and WebFetch get HTTP 403 or a bot page (Cambridge,
ScienceDirect, CORE, DBLP, the Wayback Machine). Give the owner the DOI and ask for the
PDF in `raw/` (gitignored); read it with `pdftotext -layout`. Never send the owner's
e-mail to an API that asks for one (Unpaywall).

- Wolfram, "Combinators: A Centennial View", 2021, doi:10.48550/arXiv.2103.12811. By machine,
  exhaustive, the other side: every expression made of S and K by size (80 at size 4, 2,688
  at size 6, 16,896 at size 7, 109,824 at size 8), their halting, and the shortest S-K
  program for `x(x)` (size 6), `x(x)(x)` (7), `x(x(x))` (8). Our section 5 (cheapest S-K
  expression of a bird) overlaps it; our census of the birds does not appear in it.
- Grygiel and Lescanne, "Counting terms in the binary lambda calculus", arXiv:1401.0379 (JFP
  2015): closed terms counted by Tromp's binary size, about 1.963^n. OEIS A114852, A195691.
- Giraudo, "The combinator M and the Mockingbird lattice", 2022,
  doi:10.48550/arXiv.2204.03586: the terms made of M alone, as a lattice, counted.
- TLCA open problems 6 and 7 (Statman), https://tlca.di.unito.it/opltlca/opltlcasu13.html
  and `opltlcasu14.html`. Problem 6: is a finite set of proper combinators a basis? Open in
  general; undecidable for normal combinators that need not be proper (the page says the
  problem was stated in Statman 1993: it is not in that paper). Problem 7 states:
  "Some combinator of order 3 or more is necessary for a basis of proper combinators
  [Statman, 1986]". `cores.ts` uses it as a proof (`LEAST_ORDER`).

Read in full (the owner's copies are in `raw/`, gitignored; their text in `.local/papers/`):

- Broda and Damas, "On combinatory complete sets of proper combinators", J. Functional
  Programming 7(6), 1997, 593-612, doi:10.1017/S0956796897002888. What it gives us:
  - Craig's theorems (their 3.2 and 5.2, from Curry and Feys 1958): a proper combinator
    built from birds that are not selectors is not a selector; from birds with no
    parentheses, has none; from birds that drop nothing, drops nothing; from birds that
    repeat nothing, repeats nothing. `cores.ts` uses the last three as proofs.
  - Their "defines" is without eta: `N x1 … xn` must reduce to the body. Ours is with eta
    (a bird is a beta-eta normal form). So the first theorem does not hold for us: a set
    with no selector builds K as `a => b => c => d => a(c)(d)`. `cores.ts` flags these bases
    (`selector: false`): they are bases only with eta.
  - Theorems 3.7 and 4.4: exact conditions for a set of linear (each parameter once) or
    affine (at most once) proper combinators to be a basis of the linear or affine
    calculus, by a linear Diophantine equation. Decidable: `exact.ts`, `worlds.ts`.
  - Figure 1 and theorem 5.4: a basis of the linear calculus plus a bird that uses one
    parameter exactly twice is a basis of the λI-calculus; a basis of λI plus K is a basis
    of everything. A sufficient condition for sets of four birds or more.
  - "The decidability problem for sets of proper combinators remains open."
- Statman, "Some examples of non-existent combinators", Theoretical Computer Science 121,
  1993, 441-448, doi:10.1016/0304-3975(93)90096-C. It does **not** state the basis problem
  (the TLCA page says it does). It proves that no combination of B and M is a fixed point
  combinator (`Y x → x (Y x)`), also found by Wos and McCune: of use for part 3.

- Bunder, "Lambda terms definable as combinators", Theoretical Computer Science 169, 1996,
  3-21, doi:10.1016/S0304-3975(96)00111-9. It is **not** about which sets are bases: for
  fixed sets, it gives exactly the lambda terms they define, **with eta** (its condition C
  allows eta steps, as our birds do). What it gives us:
  - Theorem 1: `B C I` defines exactly the terms where every lambda uses its variable once
    (the linear world); `B C K`, at most once (the affine world); `B C I W`, at least once;
    `S K`, everything. A check of `exact.ts` from another paper.
  - Theorem 4: `B B' I` and `B B' I W` (`B' = a => b => c => b(a(c))`) build, among the
    birds of the linear world or of `B C I W`, those whose parameters come in order: in
    every application of the body, the latest parameter of the left side is not later than
    the latest of the right side (his "hereditary right maximal" terms). No flip: `C` is
    not built. `tests/bunder.test.ts` checks `closure` against theorems 1 and 4, both ways:
    nothing built outside the class, every bird of the class up to a size built.
  - His classes are about lambda terms with inner lambdas. Read on a bird, the condition is
    taken on its body in eta normal form: an eta expansion does not move the latest
    parameter of a side. That reading is ours; the test agrees with it on 32,772 birds built
    by `B B' I W` and 725 by `B B' I`.
  - Theorems 2, 3, 5, 6 (`B T I`, `B T I K`, `B T I W`, `B B' I K`, and each without `I`):
    not used. `B T I` with `T = a => b => b(a)` is a basis of the linear world, so its class
    on birds is the whole linear world. His `T` has three parameters (`T x y z ≥ y x z`),
    equal to ours by eta only: the exact test says `B T I` is a linear basis with ours, and
    not with his. One more case where eta decides.
  - `S = B (B (B W) C) (B B)`, `S = B (T (B W (B B) T)) (B (B B T) (B B))`.

Not read, and no copy on line: Statman, "On Translating Lambda Terms into Combinators; The
Basis Problem", Proc. First IEEE Symposium on Logic in Computer Science (LICS), 1986, pages
378-382. The first LICS has no DOI and no PDF: its only page is the abstract,
https://lics.siglog.org/1986/Statman-OnTranslatingLambda.html. A library holds the printed
proceedings (IEEE Computer Society Press, ed. Meyer). Broda and Damas cite it for: the
order-3 theorem we use, other necessary conditions for a basis, and its theorem 1, which
extends a basis of the affine calculus to a basis of everything. We use the order-3 theorem
on the word of the TLCA page and of Broda and Damas, not on its proof.

The name tables behind `data/known-birds.json`: Smullyan (`smullyan`), `loophp/combinator`
(`loophp`), lahteenmaki.net (`lahteenmaki`), the Haskell package `data-aviary`, and the
"Ornithodex" of https://wiki.xxiivv.com/site/combinatory_logic.html (`xxiivv`, 48 rows: it
adds the konstant mocker `KM` and the crossed konstant mocker `CKM`, and calls Φ the
nightingale).

Not found: a published census by machine of the proper combinators, of their atoms or of
their minimal bases. Not found is not "does not exist": write "we did not find".

## Traps

- A background loop `until ! pgrep -f rewrite.ts; do sleep 5; done` never ends: `pgrep -f`
  finds the loop itself, whose command line holds the name. Wait on the pid
  (`while kill -0 <pid>`), or on a line of the log.
- `vp run ready` while a campaign runs: `Error: Test timed out in 5000ms` in
  `packages/lib/tests/safe.test.ts` and in the tests of `closure`. The machine is busy, the
  code is not wrong: run the gate when the campaign has ended.
- Heap: `closure` with the 50 known birds as a base and `maxCost: 4` holds millions of terms:
  `FATAL ERROR: Ineffective mark-compacts near heap limit`. Keep `maxEntries`.
- `trace` keeps the key of every term it met: on an expression of hundreds of birds, a budget
  of millions of steps ends in `heap out of memory`, and a loop on `step` alone runs for an
  hour. `verify.ts` keeps `trace` small and falls back on `normalize` on the whole expression
  ("confirmed at once").
- A check written as a scratch script: time it on three items and print one line per item
  before running it on all of them. Do not pipe it through `tail`: nothing shows until it ends.
- Heap again: `closure` without `keep` on every bird below size 9 (145 birds) dies the same
  way at 300,000 entries: the normal forms that are not birds are large. Pass `keep`.
- `pkill -f "src/discover.ts"` in a compound command kills the shell that runs it (the pattern
  is in its own command line): the command ends with exit code 144 and nothing after runs.
- `max-lines` (300 per file), `max-lines-per-function`, `max-classes-per-file` (1),
  `import(max-dependencies)` (10) and `vitest(no-conditional-in-test)` (`??` counts): split
  the file, or move the default into a helper.
- `prefer-readonly-parameter-types` rejects a parameter whose type holds a `ReadonlyMap`, an
  `Iterable` or a typed array. Pass a lookup function (`grid.get`, `closure.get`), a
  `readonly T[]`, or keep the mutable state in a class (`Tally`, `Search`, `Machine`).
- A method named `find` on your own object is taken for `Array#find`
  (`unicorn(no-array-callback-reference)`, `prefer-array-some`): name it `get`.
- `max-params`: no `(item, index)` callback. Use `[...items.entries()]` and destructure, `range`,
  `sum`, `sortBy` (`util.ts`, which holds the one binary function: the comparator).
- `no-map-spread`: build the object in a named function, call it from `map`.
- `worker.postMessage(job)` fails `unicorn(require-post-message-target-origin)`: pass the
  transfer list, `postMessage(job, [])`.
- `vp check --fix` removes a literal `undefined` argument (`evaluate(term)(undefined)` becomes
  `evaluate(term)()`): declare the parameter optional.
- `Map.groupBy` and the iterator helpers (`entries().every`) are not in the `lib` of
  `tsconfig.base.json` (ES2023): every use is an `error` typed value for the linter.
- The largest cell kept in memory is `(params, leaves − 1)`: 6 × 7 is fine, 6 × 8 is not.
