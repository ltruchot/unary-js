# maieutics

Every curried unary function of the form `a => b => c => body`, enumerated, compared and
combined by the machine: the experiment for the second part of "Maieutics of computers", which
follows [part 1](https://medium.com/@loic.truchot.pro/maieutics-of-computers-1-3-3a859f1e1812).
The article is [`article.md`](article.md), published on Medium on October 17, 2026.

The package is private: it is an experiment, not a library.

## Why it exists

Part 1 listed a handful of functions of one argument by hand and promised an algorithm that
lists them all. This package is that algorithm, and the evidence behind every claim of part 2:

- the counts of the article (functions listed, removed as repeats, named in the books, not
  built from smaller ones) are read from [`results/`](results/), never typed by hand;
- every block of code in the article runs, and a test fails when the text and the results
  disagree;
- the same settings give the same files, so anyone can run the campaign again and check.

It is also the starting point of part 3 (numbers, booleans, pairs, recursion built from
functions alone): the engine in [`src/`](src/) reduces and compares terms, and the first
probes on those subjects are in [`lab/`](lab/).

## Getting started

From the repository root, with [Vite+](https://viteplus.dev/) installed:

```bash
vp install
vp -C packages/maieutics test            # the engine on small bounds: a few seconds
vp -C packages/maieutics run discover    # the full campaign: minutes, rewrites results/
```

Then read [`results/summary.md`](results/summary.md), and [`article.md`](article.md) for the
story.

## What is in the package

| Folder                 | Content                                                                             |
| ---------------------- | ----------------------------------------------------------------------------------- |
| [`src/`](src/)         | the engine and the campaign: enumerate, reduce, compare, multiply, search for bases |
| [`tests/`](tests/)     | the engine on small bounds, and the article held to its numbers and its code        |
| [`data/`](data/)       | `known-birds.json`: the published tables of combinators, one source per row         |
| [`results/`](results/) | what the campaign wrote: a summary in tables and the complete data in JSON          |
| [`lab/`](lab/)         | one-off probes written while the article took shape (see below)                     |
| [`medium/`](medium/)   | how the article gets from `article.md` to a Medium story (see below)                |

## What it does

1. **Enumerates** every proper combinator (parameters, then a body made only of applications of
   them) with given numbers of parameters and of variable occurrences, and checks the count
   against the formula `parameters^leaves × Catalan(leaves − 1)`.
2. **Removes the equivalent ones**: eta (`a => b => a(b)` is `a => a`) is the only equivalence
   between these terms. What is left is called a bird.
3. **Compares** the birds with the published tables of combinators
   ([`data/known-birds.json`](data/known-birds.json), one source per row).
4. **Multiplies** them: the table of X(Y) for every pair, the birds that are not a product of
   smaller ones, the families a bird grows from the identity.
5. **Searches for bases**: which sets of birds rebuild all the others.
6. **Goes beyond**: every closed lambda term of a size, lambdas anywhere, reduced step by step.

## Commands

| Command                                 | Does                                                     |
| --------------------------------------- | -------------------------------------------------------- |
| `vp -C packages/maieutics test`         | The engine, on small bounds: a few seconds               |
| `vp -C packages/maieutics run discover` | The campaign: minutes on every core, rewrites `results/` |

Options of the campaign, after the task name: `--params`, `--leaves`, `--table-size`, `--pool-size`,
`--core-size`, `--closed-size`, `--threads`, `--out`.

## The article

[`article.md`](article.md) is held to two rules by `tests/article.test.ts`: every block of
code runs and prints what its comment says, and every number is the one of `results/`.

## The lab

[`lab/`](lab/) holds the probes: short scripts that import the engine to answer one question,
kept as they ran. They are a record of how the article was found, not library code, which is
why the format and lint rules of the repository skip this folder. Run one from the package
folder, most take their bounds as arguments:

```bash
cd packages/maieutics
node lab/fib.ts
```

A few of them, by the question they answer:

| Probe                          | Question                                                                |
| ------------------------------ | ----------------------------------------------------------------------- |
| `fib.ts`                       | Fibonacci with functions only: no number, no `if`, no recursion         |
| `lazy.ts`                      | a boolean that picks one branch while the other never ends              |
| `patterns.ts`, `sterne.ts`     | the pattern of a bird, and the one of `ifElse`: the tern of the article |
| `corpus.ts`                    | the shape of each function of a code base, read as a bird               |
| `rewrite.ts`, `one-rewrite.ts` | is a set of birds a basis, decided by rewriting paths                   |
| `bti.ts`, `worlds.ts`          | linear and affine birds, and the sets that build them                   |

The others explore bases, atoms and candidates for names. A probe that reads `results/` needs
the campaign to have run.

## Publishing on Medium

Medium has no code highlighting and no tables: each block of code and each table of the
article is a public gist, embedded by its link. [`medium/`](medium/) automates it, from the
repository root:

```bash
python3 packages/maieutics/medium/build.py     # cuts article.md into medium/gists/ and runs every block
python3 packages/maieutics/medium/to_page.py   # writes .local/maieutics-2-medium.html, the page to paste
```

`build.py` prints `ok` for each block whose output matches its comments. `medium/urls.json`
maps each gist file to its address; a block changed in the article is changed in its gist too
(`gh gist edit <id> <file>`).

## Results

[`results/summary.md`](results/summary.md) is the campaign in tables; the JSON files next to
it hold the same data, complete. The same settings give the same files.

A term found by a search is proven, with its expression. A term not found is only "not found
within the limits of the search": the reports say which limits.
