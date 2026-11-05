# maieutics

Every curried unary function of the form `a => b => c => body`, enumerated, compared and
combined by the machine: the experiment for the second part of "Maieutics of computers", which
follows [part 1](https://medium.com/@loic.truchot.pro/maieutics-of-computers-1-3-3a859f1e1812).
The article is [`article.md`](article.md), a first draft.

The package is private: it is an experiment, not a library.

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

## Results

[`results/summary.md`](results/summary.md) is the campaign in tables; the JSON files next to
it hold the same data, complete. The same settings give the same files.

A term found by a search is proven, with its expression. A term not found is only "not found
within the limits of the search": the reports say which limits.
