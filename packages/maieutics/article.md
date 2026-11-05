# Maieutics of computers 2/3

_How my computer named its own stuff, and found a bird in my code…_

> A word before we start. Between
> [part 1](https://medium.com/@loic.truchot.pro/maieutics-of-computers-1-3-3a859f1e1812) and
> this one, six years passed, and the LLMs arrived. The program behind this article was
> written with one. That is why the search goes this far! But the method did not change, and
> it is naive on purpose: we brute-force the lambda calculus first, books closed. We compare
> with what exists **after**.

In part 1, I talked to my computer with nothing but functions of one argument. He gave me
this, and I wrote it down by hand:

```js
const identity = (a) => a;
const left = (a) => (_) => a;
const self_apply = (a) => a(a);
const partial = (a) => (b) => a(b);
const store = (a) => (b) => b(a);
```

Then I made a promise: find an algorithm to generate all these curious possibilities, be
exhaustive, let him name his own stuff, and teach him if we know an equivalent. And I
wrote: "OMG, I can't wait to see the monster born."

I waited six years. Sorry()!

Prerequisites: part 1, and patience with parentheses.

## The rule of the game

A function, here, is some parameters, then a body where the parameters are applied to each
other. Nothing else: `a => b => c => a(c)(b(c))`. No numbers, no strings, no `if`.

How many are there? Count the parameters (`p`), count how many times a parameter is written
in the body (the leaves, `n`). Each leaf is one of `p` names, and the parentheses can be
placed in a Catalan number of ways: `p^n × Catalan(n − 1)` functions.

So it is a finite list each time. A machine can write it!

## The monster is born

Up to 6 parameters and 7 leaves, it listed 52,736,817 functions.

Is it right? In each of the 42 cases, the count is exactly what the formula says. Nothing
forgotten, nothing twice.

And he names his own stuff, as promised. His names are not pretty: `[λabc.abb]`,
`[λab.b(aa)]`. But they are his.

Do you feel a bit overwhelmed? 52 million! Courage: most of it is going to melt.

## He repeats himself

In part 1 I threw away by hand "what is repeating". I had already met the main case:

```js
const identity = (a) => a;
const partial = (a) => (b) => a(b);
const shout = (a) => `${a}!`;

log(partial(shout)("hey")); // hey!
log(identity(shout)("hey")); // hey!
```

`partial` takes a function and gives back a function that does the same thing. It is
`identity`, the long way! Whenever a body ends with its last parameter, used nowhere else,
that parameter can go.

This removes 928,995 functions. The 51,807,822 that are left are all really different.

(That last sentence is not mine: it is a theorem of Corrado Böhm, 1968. For two of them,
there is always an input where they disagree.)

## Now I teach him: the birds

Only now, I open the books. And my little list of part 1 was the beginning of a famous one!
Logicians call these functions combinators, and Raymond Smullyan named them after birds in
_To Mock a Mockingbird_ (1985).

| part 1       | the bird                |
| ------------ | ----------------------- |
| `identity`   | the idiot, `I`          |
| `left`       | the kestrel, `K`        |
| `self_apply` | the mockingbird, `M`    |
| `store`      | the thrush, `T`         |
| `partial`    | `I` again, the long way |

I gave him the published tables: 60 birds, only to compare. He had found 54 of them, each
in its case. The bluebird (`a => b => c => a(b(c))`: it is `compose`!), the cardinal
(`a => b => c => a(c)(b)`: it is `flip`!), the warbler (`a => b => a(b)(b)`), a lark, an
owl, a robin, five queer birds, doves, eagles, a phoenix.

The 6 others are outside the rule of the game: one has 7 parameters, one is not made of
parameters only, and four never finish.

54 names for 51 million functions. So the 51 million others are new birds?

No. Sorry.

## Lego

A function can be **built**: apply small functions to each other, and a bigger one comes
out.

```js
const compose = (a) => (b) => (c) => a(b(c));
const flip = (a) => (b) => (c) => a(c)(b);
const self_apply = (a) => a(a);
const quizzical = (a) => (b) => (c) => b(c(a));

const share = compose(flip)(flip(compose(self_apply)(quizzical)));

const f = (a) => (b) => `f(${a})(${b})`;
const g = (a) => `g(${a})`;
log(share(f)(g)("x")); // f(x)(g(x))
```

He wrote this one by himself, from four smaller functions. `share` is
`a => b => c => a(c)(b(c))`: the starling, `S`.

So I asked him: which functions can **not** be built from smaller ones?

His answer: 50 functions. The biggest has 8 symbols. After that: none, forever.

Why does it stop? Because of `S`. With the kestrel `K` (my `left`), it builds every function
there is. Moses Schönfinkel proved it in 1924, before any computer existed. I did not tell
him. He fell on it!

Remember the hypothesis of part 1: informatics was discovered, not invented. Well. A
program that knows nothing just rediscovered 1924.

### And without my ruler?

"Smaller" was my choice: I counted symbols. Why symbols? I had no answer. So
here is the same question with no ruler. A function is **below** another when it has no more
parameters and no more leaves, and fewer of one. An **atom** is a function that the
functions below it do not build.

Among the 1,070 functions up to 10 symbols, 143 are atoms.

| parameters | 1 leaf | 2 leaves | 3 leaves | 4 leaves |
| ---------- | ------ | -------- | -------- | -------- |
| 1          | 1 / 1  | 1 / 1    | 2 / 2    | 5 / 5    |
| 2          | 2 / 2  | 2 / 3    | 13 / 15  | 64 / 78  |
| 3          | 1 / 3  | 4 / 7    | 20 / 50  | 0 / 389  |

(atoms / functions in the case.) With one parameter, everything is an atom: `a => a(a)`,
`a => a(a)(a)`, forever. With 3 parameters and 4 leaves: nothing. The new things are
infinite, but only along the edges. "The same, once more."

## Two bricks? Three

Schönfinkel needs two bricks, but his `S` is itself made of smaller ones. What about the
small functions? I let him try every set of one, two and three functions among the 145 smallest.

| functions in a set | sets    | proven not enough | enough | not decided |
| ------------------ | ------- | ----------------- | ------ | ----------- |
| 1                  | 145     | 124               | 0      | 21          |
| 2                  | 10,440  | 6,291             | 0      | 4,149       |
| 3                  | 497,640 | 205,571           | 506    | 291,563     |

No single function, no pair, and 506 trios!

Here is one. Take the warbler and make it wait for one more argument, which it ignores:

```js
const compose = (a) => (b) => (c) => a(b(c));
const flip = (a) => (b) => (c) => a(c)(b);
const warble_later = (a) => (b) => (_) => a(b)(b);

const left = flip(warble_later(compose)(flip));
const share = compose(flip)(
  compose(flip(compose(flip)(warble_later))(flip))(compose(compose(flip)(compose))),
);

const f = (a) => (b) => `f(${a})(${b})`;
const g = (a) => `g(${a})`;
log(left(f)(g)("x")("y")); // f(x)(y)
log(share(f)(g)("x")); // f(x)(g(x))
```

Composing, flipping, and one strange little function: a complete computer. (`left` comes
back the long way, as `partial` did. He counts that as the same function, and so do I.)

One surprise in the 506. The function that appears in the most trios is not `compose`. It is
its mirror, `a => b => c => b(a(c))`, in 273 of them: do `a`, then `b`. Smullyan calls it the
queer bird. We call it `pipe`.

## So, where are the new birds?

This is the question I was waiting for since 2020.

Of the 50 functions that nothing smaller builds, 21 have a name in the tables. 29 have none!

And they melt too. 20 of the 29 have a parameter they never use: a kestrel that drops two
(`a => b => c => a`), a thrush that ignores a third argument (`a => b => c => b(a)`). Any
bird can be given such a version. It is a recipe, not a discovery. Three more are a named
bird with its two arguments exchanged. Six are left, and they are four shapes, two of them
written both ways:

```js
const cuckoo = (a) => (b) => a(a(b));
const pigeon = (a) => (b) => a(b)(a);
const lyrebird = (a) => a(a)(a);
const shout = (a) => `${a}!`;
const countdown = (n) => (self) => (n === 0 ? "liftoff" : `${n} ${self(n - 1)(self)}`);

log(cuckoo(shout)("x")); // x!!
log(cuckoo(cuckoo)(shout)("x")); // x!!!!
log(pigeon(countdown)(3)); // 3 2 1 liftoff
```

I named them myself, I could not resist. The cuckoo does the same thing twice (it is the
number 2 of Alonzo Church, 1930s). The pigeon gives a function to itself, last, so
`countdown` calls itself without having a name. The lyrebird and its twin `a => a(a(a))`
are the next steps after the mockingbird.

Cute. But I looked for them in my own library: not there. Not once. A language with types
does not let a function be applied to itself.

Phew. Six years, 52 million functions, and nothing both new and useful? It falls a bit
flat, doesn't it?

## OK, so what? Turn the monster around

I was asking the wrong question. I asked him which functions are bricks. I should have
asked which shapes my own code is made of.

My code is [unary-js](https://github.com/ltruchot/unary-js), the library of part 1, and a few
problems solved with it. He read each function as a shape: the parameters stay, and whatever
comes from outside (another function, an operator, a constant) becomes one more parameter,
in front. `(b1) => (b2) => not(and(b1)(b2))` has the shape `a => b => c => d => a(b(c)(d))`:
a blackbird!

He read 168 functions and found 68 different shapes. 18 shapes have a name, and they cover 108 of the 168 functions.

`identity` first (all the wrapped operators), then `left` (every `() => something`), then
`flip`, `compose`, the blackbird, the dove, the phoenix. Every shape that comes back three
times or more is a named bird, sometimes with its arguments in another order.

So what repeats already has a name. The books were right.

Except for one function. The one everything else in my library leans on.

## The tern

```js
const ifElse = (cond) => (f) => (g) => (a) => (cond(a) ? f(a) : g(a));
```

If, then, else. But look: `?` and `:` are not functions. My `ifElse` was a fake! Take the
operator out, and here is what is left:

```js
const tern = (a) => (b) => (c) => (d) => (e) => a(b(e))(c)(d)(e);

const choose = (cond) => (yes) => (no) => (cond ? yes : no);
const isEven = (n) => n % 2 === 0;
const half = (n) => n / 2;
const triple = (n) => 3 * n + 1;

const ifElse = tern(choose);
log(ifElse(isEven)(half)(triple)(10)); // 5
log(ifElse(isEven)(half)(triple)(27)); // 82
```

Something that chooses (`a`), a test (`b`), two functions (`c` and `d`), a value (`e`). It
tests the value, picks one of the two functions, and gives it the value. The value is used
twice: once to decide, once to act.

I rewrote the `ifElse` of the library this way. Every test still passes. It was him all
along!

### He does not compute what he does not take

There is a sister shape, which applies both functions and then picks a result. It looks the
same. It is not:

```js
const tern = (a) => (b) => (c) => (d) => (e) => a(b(e))(c)(d)(e);
const strict = (a) => (b) => (c) => (d) => (e) => a(b(e))(c(e))(d(e));

const choose = (cond) => (yes) => (no) => (cond ? yes : no);
const isEven = (n) => n % 2 === 0;
const half = (n) => n / 2;
const forever = (n) => forever(n);

log(tern(choose)(isEven)(half)(forever)(10)); // 5

let crashed = "no";
try {
  strict(choose)(isEven)(half)(forever)(10);
} catch {
  crashed = "yes";
}
log(crashed); // yes
```

JavaScript computes an argument before it calls. The sister asks for both results, so she
runs the branch that never ends, and crashes like `self_apply(self_apply)` in part 1. The
tern asks for nothing: two functions are on the table, one is called.

That is how to be lazy in a language that is not: handle functions, not results.

### With nothing but functions

`left` keeps its first argument. Its mirror keeps the second. Call them `yes` and `no`: they
choose by themselves, and the tern needs no `choose` any more.

```js
const tern = (a) => (b) => (c) => (d) => (e) => a(b(e))(c)(d)(e);
const identity = (a) => a;
const yes = (a) => (_) => a;
const no = (_) => (b) => b;
const then = (_) => "then";
const otherwise = (_) => "else";

log(tern(identity)(identity)(then)(otherwise)(yes)); // then
log(tern(identity)(identity)(then)(otherwise)(no)); // else
```

A decision, made of five parameters and six leaves. No `if` anywhere.

### Why did nobody give it a bird?

My guess:

- The birds were named one puzzle at a time, and no puzzle asked for this one.
- Every language gives it for free, as a keyword. Who names the air?
- Its **use** has names: `ifElse` in Ramda and in my library, `select` in a Haskell package.
  The shape itself, where "what chooses" is a parameter like the others, I did not find.

I named it the **tern**. A tern is a seabird that hovers, chooses, and dives once. And a
tern is a set of three, as in "ternary".

## The count

The machine listed 52,736,817 functions. 928,995 said the same thing as a shorter one.

Of the 51,807,822 that are left, the books name 60. All but 50 are made of smaller ones.

Of those 50, 29 had no name. None of the 29 is the shape of a function in my code.

And the one that decides, "if, then, else", without computing the branch it does not take,
had no bird!

It was sitting in my library from the first day. I called it `ifElse`. He never told me.

So: discovered, or invented? I did not invent this one. I just had not looked.

## For the skeptics

A brute-force result is worth what its checks are worth. Here are mine.

- Every count is compared with the formula.
- To combine the functions, he took every one of them up to 12 symbols, 10,308 functions, and applied
  each to each other: 106,254,864 products.
- Every recipe he found was computed a second time by a second program, written
  differently: all 1,070 functions up to 10 symbols were rebuilt from `S` and `K`, and
  every one of the 10,137 recipes was checked. They agree 10,137 times.
- "50 that nothing smaller builds": for 4 of them it is proven. For the 46 others, he tried every
  expression that goes through functions up to 12 symbols, and found none.
- "Proven not enough", in the table of the trios, is a real proof and not mine: three
  theorems of William Craig (1958) and one of Richard Statman (1986). "Not decided" is
  honest: he did not find a way, and I cannot prove there is none. Nobody can, in general:
  it is an open problem.
- The tern: no name in five tables of birds, in any of the 120 orders of its parameters.
  Three named birds are not enough to write it. Hoogle, which searches the Haskell
  libraries by type, finds no function of its type. Its strict sister has a name there,
  `liftA3`. And of course `S` and `K` build it, as they build everything: it is not a brick.
  It is a shape.
- The cuckoo, the pigeon and the lyrebird are the warbler applied to a famous brick
  (`W B`, `W C`, `W M`). Bricks only by my ruler.

And who did what:

- `S` and `K`: Schönfinkel, 1924. The bricks `B`, `C`, `K`, `W`: Haskell Curry, around 1930.
- The names: Smullyan, 1985, and the tables made after him.
- Listing by machine everything `S` and `K` can say: Stephen Wolfram, _Combinators: A
  Centennial View_, 2021.
- Which sets are enough: Sabine Broda and Luís Damas gave an exact test for two restricted
  worlds in 1997, and Martin Bunder described in 1996 what some sets build. He runs their
  results as tests, and agrees with them.

What I did not find anywhere is this side of the mirror: start from all the functions, not
from the bricks, and see what comes out. Maybe somebody did it. Maybe the tern has a name in
a paper I did not read. I looked, and did not find it.

## Next step

The monster has a box of bricks now, and a bird that decides.

He also met things I keep for part 3: numbers that nobody asked for, and two ways of never
finishing, one that crashes and one that does not. Booleans, pairs, lists, recursion: next
time we try to build a real program with nothing else.

Can the monster count to ten? I can't wait. (Less than six years, I promise.)
