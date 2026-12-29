# Campaign

Settings: `{"params":6,"leaves":7,"tableSize":12,"poolSize":10,"coreSize":8,"targetSize":9,"closedSize":12,"budget":{"steps":300,"nodes":60}}`

## 1. The census

52736817 terms enumerated: exactly the number the formula gives, in every cell. Eta removes 928995 of them, and 51807822 birds are left.

| parameters | leaves | terms | eta-reducible | birds | patterns | only I | only B | only C | only K | only W | named |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 1 | 1 | 0 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | I A I* I** |
| 1 | 2 | 1 | 0 | 1 | 1 | 0 | 0 | 0 | 0 | 1 | M |
| 1 | 3 | 2 | 0 | 2 | 2 | 0 | 0 | 0 | 0 | 1 |  |
| 1 | 4 | 5 | 0 | 5 | 5 | 0 | 0 | 0 | 0 | 1 |  |
| 1 | 5 | 14 | 0 | 14 | 14 | 0 | 0 | 0 | 0 | 1 |  |
| 1 | 6 | 42 | 0 | 42 | 42 | 0 | 0 | 0 | 0 | 1 |  |
| 1 | 7 | 132 | 0 | 132 | 132 | 0 | 0 | 0 | 0 | 1 |  |
| 2 | 1 | 2 | 0 | 2 | 0 | 0 | 0 | 0 | 2 | 0 | Ki K |
| 2 | 2 | 4 | 1 | 3 | 1 | 0 | 0 | 1 | 0 | 0 | KM T CKM |
| 2 | 3 | 16 | 1 | 15 | 6 | 0 | 0 | 0 | 0 | 2 | O L W' W |
| 2 | 4 | 80 | 2 | 78 | 35 | 0 | 0 | 0 | 0 | 6 | U M2 |
| 2 | 5 | 448 | 5 | 443 | 210 | 0 | 0 | 0 | 0 | 14 |  |
| 2 | 6 | 2688 | 14 | 2674 | 1302 | 0 | 0 | 0 | 0 | 30 |  |
| 2 | 7 | 16896 | 42 | 16854 | 8316 | 0 | 0 | 0 | 0 | 62 |  |
| 3 | 1 | 3 | 0 | 3 | 0 | 0 | 0 | 0 | 3 | 0 |  |
| 3 | 2 | 9 | 2 | 7 | 0 | 0 | 0 | 0 | 1 | 0 | jalt |
| 3 | 3 | 54 | 4 | 50 | 2 | 0 | 1 | 4 | 0 | 0 | Q4 Q3 Q2 Q Q1 B F V R C |
| 3 | 4 | 405 | 16 | 389 | 30 | 0 | 0 | 0 | 0 | 3 | S S' W* H |
| 3 | 5 | 3402 | 80 | 3322 | 350 | 0 | 0 | 0 | 0 | 18 |  |
| 3 | 6 | 30618 | 448 | 30170 | 3780 | 0 | 0 | 0 | 0 | 75 |  |
| 3 | 7 | 288684 | 2688 | 285996 | 39732 | 0 | 0 | 0 | 0 | 270 |  |
| 4 | 1 | 4 | 0 | 4 | 0 | 0 | 0 | 0 | 4 | 0 |  |
| 4 | 2 | 16 | 3 | 13 | 0 | 0 | 0 | 0 | 3 | 0 |  |
| 4 | 3 | 128 | 9 | 119 | 0 | 0 | 0 | 0 | 1 | 0 | jalt' |
| 4 | 4 | 1280 | 54 | 1226 | 5 | 0 | 3 | 18 | 0 | 0 | B3 B1 G D C' F* V* R* C* |
| 4 | 5 | 14336 | 405 | 13931 | 140 | 0 | 0 | 0 | 0 | 4 | J Φ Ψ W** |
| 4 | 6 | 172032 | 3402 | 168630 | 2730 | 0 | 0 | 0 | 0 | 40 |  |
| 4 | 7 | 2162688 | 30618 | 2132070 | 46200 | 0 | 0 | 0 | 0 | 260 |  |
| 5 | 1 | 5 | 0 | 5 | 0 | 0 | 0 | 0 | 5 | 0 |  |
| 5 | 2 | 25 | 4 | 21 | 0 | 0 | 0 | 0 | 6 | 0 |  |
| 5 | 3 | 250 | 16 | 234 | 0 | 0 | 0 | 0 | 4 | 0 |  |
| 5 | 4 | 3125 | 128 | 2997 | 0 | 0 | 0 | 0 | 1 | 0 |  |
| 5 | 5 | 43750 | 1280 | 42470 | 14 | 0 | 9 | 96 | 0 | 0 | B2 E D2 D1 F** V** R** C** |
| 5 | 6 | 656250 | 14336 | 641914 | 630 | 0 | 0 | 0 | 0 | 5 |  |
| 5 | 7 | 10312500 | 172032 | 10140468 | 18480 | 0 | 0 | 0 | 0 | 75 | Γ |
| 6 | 1 | 6 | 0 | 6 | 0 | 0 | 0 | 0 | 6 | 0 |  |
| 6 | 2 | 36 | 5 | 31 | 0 | 0 | 0 | 0 | 10 | 0 |  |
| 6 | 3 | 432 | 25 | 407 | 0 | 0 | 0 | 0 | 10 | 0 |  |
| 6 | 4 | 6480 | 250 | 6230 | 0 | 0 | 0 | 0 | 5 | 0 |  |
| 6 | 5 | 108864 | 3125 | 105739 | 0 | 0 | 0 | 0 | 1 | 0 |  |
| 6 | 6 | 1959552 | 43750 | 1915802 | 42 | 0 | 28 | 600 | 0 | 0 |  |
| 6 | 7 | 36951552 | 656250 | 36295302 | 2772 | 0 | 0 | 0 | 0 | 6 |  |

## 2. The known birds

| bird | name | definition | parameters | leaves | found | note |
| --- | --- | --- | --- | --- | --- | --- |
| I | identity (idiot) | `a => a` | 1 | 1 | yes | same as A, I*, I** |
| A | applicator | `a => b => a(b)` | 1 | 1 | yes | same as I, I*, I** |
| I* | identity once removed | `a => b => a(b)` | 1 | 1 | yes | same as I, A, I** |
| I** | identity twice removed | `a => b => c => a(b)(c)` | 1 | 1 | yes | same as I, A, I* |
| K | kestrel | `a => b => a` | 2 | 1 | yes |  |
| Ki | kite | `a => b => b` | 2 | 1 | yes |  |
| M | mockingbird | `a => a(a)` | 1 | 2 | yes |  |
| KM | konstant mocker | `a => b => b(b)` | 2 | 2 | yes |  |
| CKM | crossed konstant mocker | `a => b => a(a)` | 2 | 2 | yes |  |
| T | thrush | `a => b => b(a)` | 2 | 2 | yes |  |
| W | warbler | `a => b => a(b)(b)` | 2 | 3 | yes |  |
| W' | converse warbler | `a => b => b(a)(a)` | 2 | 3 | yes |  |
| L | lark | `a => b => a(b(b))` | 2 | 3 | yes |  |
| O | owl | `a => b => b(a(b))` | 2 | 3 | yes |  |
| U | turing | `a => b => b(a(a)(b))` | 2 | 4 | yes |  |
| M2 | double mockingbird | `a => b => a(b)(a(b))` | 2 | 4 | yes |  |
| B | bluebird | `a => b => c => a(b(c))` | 3 | 3 | yes |  |
| C | cardinal | `a => b => c => a(c)(b)` | 3 | 3 | yes |  |
| S | starling | `a => b => c => a(c)(b(c))` | 3 | 4 | yes |  |
| S' | the missing bird | `a => b => c => a(b(c))(c)` | 3 | 4 | yes |  |
| R | robin | `a => b => c => b(c)(a)` | 3 | 3 | yes |  |
| F | finch | `a => b => c => c(b)(a)` | 3 | 3 | yes |  |
| V | vireo | `a => b => c => c(a)(b)` | 3 | 3 | yes |  |
| H | hummingbird | `a => b => c => a(b)(c)(b)` | 3 | 4 | yes |  |
| Q | queer bird | `a => b => c => b(a(c))` | 3 | 3 | yes |  |
| Q1 | quixotic bird | `a => b => c => a(c(b))` | 3 | 3 | yes |  |
| Q2 | quizzical bird | `a => b => c => b(c(a))` | 3 | 3 | yes |  |
| Q3 | quirky bird | `a => b => c => c(a(b))` | 3 | 3 | yes |  |
| Q4 | quacky bird | `a => b => c => c(b(a))` | 3 | 3 | yes |  |
| W* | warbler once removed | `a => b => c => a(b)(c)(c)` | 3 | 4 | yes |  |
| jalt | alternative J | `a => b => c => a(b)` | 3 | 2 | yes |  |
| B1 | blackbird | `a => b => c => d => a(b(c)(d))` | 4 | 4 | yes |  |
| B3 | becard | `a => b => c => d => a(b(c(d)))` | 4 | 4 | yes |  |
| D | dove | `a => b => c => d => a(b)(c(d))` | 4 | 4 | yes |  |
| G | goldfinch | `a => b => c => d => a(d)(b(c))` | 4 | 4 | yes |  |
| J | jay | `a => b => c => d => a(b)(a(d)(c))` | 4 | 5 | yes |  |
| Φ | phoenix (starling prime, nightingale) | `a => b => c => d => a(b(d))(c(d))` | 4 | 5 | yes |  |
| Ψ | psi | `a => b => c => d => a(b(c))(b(d))` | 4 | 5 | yes |  |
| C' | cardinal prime | `a => b => c => d => a(b(d))(c)` | 4 | 4 | yes |  |
| C* | cardinal once removed | `a => b => c => d => a(b)(d)(c)` | 4 | 4 | yes |  |
| R* | robin once removed | `a => b => c => d => a(c)(d)(b)` | 4 | 4 | yes |  |
| F* | finch once removed | `a => b => c => d => a(d)(c)(b)` | 4 | 4 | yes |  |
| V* | vireo once removed | `a => b => c => d => a(d)(b)(c)` | 4 | 4 | yes |  |
| W** | warbler twice removed | `a => b => c => d => a(b)(c)(d)(d)` | 4 | 5 | yes |  |
| jalt' | alternative J prime | `a => b => c => d => a(b)(c)` | 4 | 3 | yes |  |
| B2 | bunting | `a => b => c => d => e => a(b(c)(d)(e))` | 5 | 5 | yes |  |
| E | eagle | `a => b => c => d => e => a(b)(c(d)(e))` | 5 | 5 | yes |  |
| D1 | dickcissel | `a => b => c => d => e => a(b)(c)(d(e))` | 5 | 5 | yes |  |
| D2 | dovekie | `a => b => c => d => e => a(b(c))(d(e))` | 5 | 5 | yes |  |
| Γ | gamma | `a => b => c => d => e => b(c(d))(a(b)(d)(e))` | 5 | 7 | yes |  |
| C** | cardinal twice removed | `a => b => c => d => e => a(b)(c)(e)(d)` | 5 | 5 | yes |  |
| R** | robin twice removed | `a => b => c => d => e => a(b)(d)(e)(c)` | 5 | 5 | yes |  |
| F** | finch twice removed | `a => b => c => d => e => a(b)(e)(d)(c)` | 5 | 5 | yes |  |
| V** | vireo twice removed | `a => b => c => d => e => a(b)(e)(c)(d)` | 5 | 5 | yes |  |
| Ê | bald eagle | `a => b => c => d => e => f => g => a(b(c)(d))(e(f)(g))` | 7 | 7 | no | beyond the bounds of the census |
| Ω | omega | `(a => a(a))(a => a(a))` |  |  | no | no normal form: loop |
| Y | fixed point (Curry) | `f => (x => f(x(x)))(x => f(x(x)))` |  |  | no | no normal form: budget |
| Z | strict fixed point | `f => (x => f(v => x(x)(v)))(x => f(v => x(x)(v)))` |  |  | no | no normal form: budget |
| Θ | sage (Turing's fixed point) | `(a => b => b(a(a)(b)))(a => b => b(a(a)(b)))` |  |  | no | no normal form: budget |
| ι | iota (one-point basis) | `f => f(a => b => c => a(c)(b(c)))(a => b => a)` |  |  | no | not a proper combinator |

## 3. The application table

10308 birds up to size 12, so 106254864 products X(Y): 37323402 are birds of the grid, 12009168 are larger birds, 52669022 are not proper combinators, 4253272 are not decided within the budget.

A bird is **prime** when the strictly smaller birds do not build it, by any expression. A product X(Y), a composition, the same bird with its arguments in another order: each is one expression among the others.

The search tries every expression whose sub-expressions are all birds up to size 12, with a normal form within the budget. Within that limit, a size marked exhaustive leaves nothing untried. A prime marked proven is one no expression at all can build.

| size | birds | primes | exhaustive |
| --- | --- | --- | --- |
| 2 | 1 | 1 | yes |
| 3 | 2 | 2 | yes |
| 4 | 4 | 2 | yes |
| 5 | 7 | 3 | yes |
| 6 | 14 | 7 | yes |
| 7 | 34 | 13 | yes |
| 8 | 83 | 22 | yes |

**There is no prime of size 9 or more.** The primes build S, as `B C (C (B M Q2))`, and K, as `K`; S and K build every bird (section 5).

What the primes rebuild, through birds up to size 12 (the others need a larger bird on the way):

| size | birds | rebuilt from the primes |
| --- | --- | --- |
| 2 | 1 | 1 |
| 3 | 2 | 2 |
| 4 | 4 | 4 |
| 5 | 7 | 7 |
| 6 | 14 | 14 |
| 7 | 34 | 34 |
| 8 | 83 | 83 |
| 9 | 236 | 236 |
| 10 | 689 | 689 |
| 11 | 2143 | 2119 |
| 12 | 7095 | 6903 |

The 50 primes:

| bird | definition | size | proven | same shape as |
| --- | --- | --- | --- | --- |
| I | `a => a` | 2 | no smaller bird |  |
| Ki | `a => b => b` | 3 | no smaller bird drops an argument | K |
| K | `a => b => a` | 3 | no smaller bird drops an argument |  |
| M | `a => a(a)` | 4 | no smaller bird repeats an argument |  |
| [λabc.a] | `a => b => c => a` | 4 |  |  |
| T | `a => b => b(a)` | 5 |  | I |
| CKM | `a => b => a(a)` | 5 |  |  |
| [λabcd.a] | `a => b => c => d => a` | 5 |  |  |
| [λa.aaa] | `a => a(a)(a)` | 6 |  |  |
| [λa.a(aa)] | `a => a(a(a))` | 6 |  |  |
| [λabc.ca] | `a => b => c => c(a)` | 6 |  | jalt |
| [λabc.ba] | `a => b => c => b(a)` | 6 |  | jalt |
| jalt | `a => b => c => a(b)` | 6 |  |  |
| [λabc.aa] | `a => b => c => a(a)` | 6 |  |  |
| [λabcde.a] | `a => b => c => d => e => a` | 6 |  |  |
| [λab.bba] | `a => b => b(b)(a)` | 7 |  | M |
| [λab.bab] | `a => b => b(a)(b)` | 7 |  | [λab.aba] |
| W' | `a => b => b(a)(a)` | 7 |  | W |
| W | `a => b => a(b)(b)` | 7 |  |  |
| [λab.aba] | `a => b => a(b)(a)` | 7 |  |  |
| [λab.b(ba)] | `a => b => b(b(a))` | 7 |  | [λab.a(ab)] |
| O | `a => b => b(a(b))` | 7 |  |  |
| [λab.b(aa)] | `a => b => b(a(a))` | 7 |  | L |
| L | `a => b => a(b(b))` | 7 |  |  |
| [λab.a(ba)] | `a => b => a(b(a))` | 7 |  | O |
| [λab.a(ab)] | `a => b => a(a(b))` | 7 |  |  |
| [λabcd.ba] | `a => b => c => d => b(a)` | 7 |  | [λabcd.ab] |
| [λabcd.ab] | `a => b => c => d => a(b)` | 7 |  |  |
| F | `a => b => c => c(b)(a)` | 8 |  | I |
| V | `a => b => c => c(a)(b)` | 8 |  | I |
| R | `a => b => c => b(c)(a)` | 8 |  | I |
| [λabc.bba] | `a => b => c => b(b)(a)` | 8 |  | [λabc.aab] |
| [λabc.bab] | `a => b => c => b(a)(b)` | 8 |  | [λabc.aba] |
| [λabc.baa] | `a => b => c => b(a)(a)` | 8 |  | [λabc.abb] |
| C | `a => b => c => a(c)(b)` | 8 |  | I |
| [λabc.abb] | `a => b => c => a(b)(b)` | 8 |  |  |
| [λabc.aba] | `a => b => c => a(b)(a)` | 8 |  |  |
| Q4 | `a => b => c => c(b(a))` | 8 |  | B |
| Q3 | `a => b => c => c(a(b))` | 8 |  | B |
| Q2 | `a => b => c => b(c(a))` | 8 |  | B |
| [λabc.b(ba)] | `a => b => c => b(b(a))` | 8 |  | [λabc.a(ab)] |
| Q | `a => b => c => b(a(c))` | 8 |  | B |
| [λabc.b(ab)] | `a => b => c => b(a(b))` | 8 |  | [λabc.a(ba)] |
| Q1 | `a => b => c => a(c(b))` | 8 |  | B |
| B | `a => b => c => a(b(c))` | 8 |  |  |
| [λabc.a(bb)] | `a => b => c => a(b(b))` | 8 |  |  |
| [λabc.a(ba)] | `a => b => c => a(b(a))` | 8 |  |  |
| [λabc.a(ab)] | `a => b => c => a(a(b))` | 8 |  |  |
| [λabcde.ba] | `a => b => c => d => e => b(a)` | 8 |  | [λabcde.ab] |
| [λabcde.ab] | `a => b => c => d => e => a(b)` | 8 |  |  |

### Without a measure: the atoms

The size is one measure among others, and the primes depend on it. A bird has two coordinates that do not: its number of parameters and its number of leaves. A bird is **below** another when it has no more of either, and fewer of one. A bird built from the birds below it is composite for every measure that grows with both coordinates; the others are the **atoms**. Every prime, for any such measure, is an atom.

The atoms among the birds up to size 10, searched through the birds up to size 12: 143. In each cell, atoms / birds:

| parameters | leaves: 1 | leaves: 2 | leaves: 3 | leaves: 4 | leaves: 5 |
| --- | --- | --- | --- | --- | --- |
| 1 | 1 / 1 | 1 / 1 | 2 / 2 | 5 / 5 | 14 / 14 |
| 2 | 2 / 2 | 2 / 3 | 13 / 15 | 64 / 78 |  |
| 3 | 1 / 3 | 4 / 7 | 20 / 50 | 0 / 389 |  |
| 4 | 1 / 4 | 2 / 13 | 0 / 119 |  |  |
| 5 | 1 / 5 | 2 / 21 | 0 / 234 |  |  |
| 6 | 1 / 6 | 2 / 31 |  |  |  |
| 7 | 1 / 7 | 2 / 43 |  |  |  |
| 8 | 1 / 8 |  |  |  |  |
| 9 | 1 / 9 |  |  |  |  |

The atoms that are not primes (93): `[λab.aaa]` `[λab.a(aa)]` `[λabcdef.a]` `[λa.aaaa]` `[λa.a(aa)a]` `[λa.aa(aa)]` `[λa.a(aaa)]` `[λa.a(a(aa))]` `[λabcdefg.a]` `[λab.bbba]` `[λab.bbab]` `[λab.bbaa]` `[λab.babb]` `[λab.baba]` `[λab.baab]` `[λab.baaa]` `[λab.abba]` `[λab.abab]` `[λab.abaa]` `[λab.aaba]` `[λab.aaaa]` `[λab.b(bb)a]` `[λab.b(ba)b]` `[λab.b(ba)a]` `[λab.b(ab)b]` `[λab.b(ab)a]` `[λab.b(aa)a]` `[λab.bb(ba)]` `[λab.bb(ab)]` `[λab.ba(bb)]` `[λab.ba(ba)]` `[λab.ba(ab)]` `[λab.ba(aa)]` `[λab.a(bb)b]` `[λab.a(bb)a]` `[λab.a(ba)b]` `[λab.a(ba)a]` `[λab.a(ab)b]` `[λab.a(ab)a]` `[λab.a(aa)a]` `[λab.ab(bb)]` `[λab.ab(ba)]` `M2` `[λab.ab(aa)]` `[λab.aa(ba)]` `[λab.aa(ab)]` `[λab.b(bba)]` `[λab.b(bab)]` `[λab.b(baa)]` `[λab.b(abb)]` `[λab.b(aba)]` `[λab.b(aaa)]` `[λab.b(b(ba))]` `[λab.b(a(bb))]` `[λab.b(a(ba))]` `[λab.b(a(ab))]` `[λab.b(a(aa))]` `[λab.a(bbb)]` `[λab.a(bba)]` `[λab.a(bab)]` `[λab.a(baa)]` `[λab.a(abb)]` `[λab.a(aba)]` `[λab.a(aab)]` `[λab.a(aaa)]` `[λab.a(b(bb))]` `[λab.a(b(ba))]` `[λab.a(b(ab))]` `[λab.a(b(aa))]` `[λab.a(a(bb))]` `[λab.a(a(ba))]` `[λab.a(a(ab))]` `[λab.a(a(aa))]` `[λabcdef.ba]` `[λabcdef.ab]` `[λabcdefgh.a]` `[λa.aaaaa]` `[λa.a(aa)aa]` `[λa.aa(aa)a]` `[λa.aaa(aa)]` `[λa.a(aaa)a]` `[λa.a(a(aa))a]` `[λa.a(aa)(aa)]` `[λa.aa(aaa)]` `[λa.aa(a(aa))]` `[λa.a(aaaa)]` `[λa.a(a(aa)a)]` `[λa.a(aa(aa))]` `[λa.a(a(aaa))]` `[λa.a(a(a(aa)))]` `[λabcdefg.ba]` `[λabcdefg.ab]` `[λabcdefghi.a]`

A second opinion: every expression found was built again from its birds and reduced by the step-by-step reducer. For the primes, 10137 of 10137 give the bird and 0 give another; for the atoms, 927 of 927, and 0.

The birds that make the most composite birds, as the function of a product: `K` 503, `jalt` 489, `[λabc.a]` 429, `[λabcd.ac]` 405, `[λabcd.ab]` 392, `[λabcd.acb]` 371, `[λabcd.adc]` 352, `[λabcd.adb]` 348, `jalt'` 310, `[λabcd.a]` 230, `[λabcde.adc]` 228, `[λabcde.adb]` 224, `L` 221, `[λabcde.ad]` 193, `[λabcde.acb]` 181

The named birds:

| bird | definition | size | made by |
| --- | --- | --- | --- |
| I | `a => a` | 2 | prime |
| Ki | `a => b => b` | 3 | prime |
| K | `a => b => a` | 3 | prime |
| M | `a => a(a)` | 4 | prime |
| KM | `a => b => b(b)` | 5 | K M |
| T | `a => b => b(a)` | 5 | prime |
| CKM | `a => b => a(a)` | 5 | prime |
| jalt | `a => b => c => a(b)` | 6 | prime |
| W' | `a => b => b(a)(a)` | 7 | prime |
| W | `a => b => a(b)(b)` | 7 | prime |
| O | `a => b => b(a(b))` | 7 | prime |
| L | `a => b => a(b(b))` | 7 | prime |
| F | `a => b => c => c(b)(a)` | 8 | prime |
| V | `a => b => c => c(a)(b)` | 8 | prime |
| R | `a => b => c => b(c)(a)` | 8 | prime |
| C | `a => b => c => a(c)(b)` | 8 | prime |
| Q4 | `a => b => c => c(b(a))` | 8 | prime |
| Q3 | `a => b => c => c(a(b))` | 8 | prime |
| Q2 | `a => b => c => b(c(a))` | 8 | prime |
| Q | `a => b => c => b(a(c))` | 8 | prime |
| Q1 | `a => b => c => a(c(b))` | 8 | prime |
| B | `a => b => c => a(b(c))` | 8 | prime |
| M2 | `a => b => a(b)(a(b))` | 9 | B M |
| U | `a => b => b(a(a)(b))` | 9 | L O |
| jalt' | `a => b => c => d => a(b)(c)` | 9 | B jalt |
| W* | `a => b => c => a(b)(c)(c)` | 10 | B W |
| H | `a => b => c => a(b)(c)(b)` | 10 | B W (B C) |
| S' | `a => b => c => a(b(c))(c)` | 10 | C (B C (B W (B V))) |
| S | `a => b => c => a(c)(b(c))` | 10 | B C (C (B M Q2)) |
| F* | `a => b => c => d => a(d)(c)(b)` | 11 | W (L Q) (B C) |
| V* | `a => b => c => d => a(d)(b)(c)` | 11 | [λab.a(ab)] (M (B C)) |
| R* | `a => b => c => d => a(c)(d)(b)` | 11 | M (B C) |
| C* | `a => b => c => d => a(b)(d)(c)` | 11 | B C |
| C' | `a => b => c => d => a(b(d))(c)` | 11 | B reordered |
| G | `a => b => c => d => a(d)(b(c))` | 11 | M B C |
| D | `a => b => c => d => a(b)(c(d))` | 11 | M B |
| B1 | `a => b => c => d => a(b(c)(d))` | 11 | [λa.aaa] B |
| B3 | `a => b => c => d => a(b(c(d)))` | 11 | W [λa.a(aa)] B |

X(X) = X only for: `I`

Composed 2 times with itself, gives I: 3 birds. `C` `F*` `C*`
Composed 3 times with itself, gives I: 2 birds. `V*` `R*`
Composed 4 times with itself, gives I: 0 birds. 
Composed 5 times with itself, gives I: 0 birds. 
Composed 6 times with itself, gives I: 0 birds. 

The widest images (the number of distinct birds X(Y) is): `I` 10308, `C` 10252, `F*` 9804, `V*` 9804, `R*` 9804, `C*` 9804, `[λab.a(bb)b]` 3909, `[λab.ab(bb)]` 3909, `[λabc.a(bb)cb]` 3893, `[λabc.ac(bb)b]` 3893, `[λabc.acb(bb)]` 3893, `[λabc.abc(bb)]` 3893, `[λabc.a(cc)bc]` 3867, `[λabc.a(cb)bc]` 3867, `[λabc.a(bc)bc]` 3867

The most fixed points (the number of Y with X(Y) = Y): `I` 10308, `[λabc.a(abc)c]` 3391, `[λabc.ab(abc)]` 3391, `[λab.a(a(ab))]` 3300, `[λab.a(a(a(ab)))]` 3290, `[λab.a(ab)]` 3288, `[λabc.ab(aac)]` 3254, `[λab.a(abb)]` 3253, `[λab.a(aba)]` 3253, `[λab.a(ab(bb))]` 3253, `[λab.a(ab(ba))]` 3253, `[λab.a(ab(ab))]` 3253, `[λab.a(ab(aa))]` 3253, `[λabc.ab(acc)]` 3253, `[λab.a(abbb)]` 3231

## 4. The families grown from the identity

141 birds G give a family I, G(I), G(G(I))… that is larger at each of its first 5 steps.

| maker | definition | G(I) | G(G(I)) | third | fourth | fifth |
| --- | --- | --- | --- | --- | --- | --- |
| K | `a => b => a` | `λab.b` | `λabc.c` | `λabcd.d` | `λabcde.e` | `λabcdef.f` |
| [λabc.a] | `a => b => c => a` | `λabc.c` | `λabcde.e` | `λabcdefg.g` | `λabcdefghi.i` | `λabcdefghijk.k` |
| [λabcd.a] | `a => b => c => d => a` | `λabcd.d` | `λabcdefg.g` | `λabcdefghij.j` | `λabcdefghijklm.m` | `λabcdefghijklmnop.p` |
| jalt | `a => b => c => a(b)` | `λab.a` | `λabc.a` | `λabcd.a` | `λabcde.a` | `λabcdef.a` |
| [λabc.aa] | `a => b => c => a(a)` | `λabc.c` | `λabcd.d` | `λabcde.e` | `λabcdef.f` | `λabcdefg.g` |
| [λabcde.a] | `a => b => c => d => e => a` | `λabcde.e` | `λabcdefghi.i` | `λabcdefghijklm.m` | `λabcdefghijklmnopq.q` | `λabcdefghijklmnopqrstu.u` |
| W | `a => b => a(b)(b)` | `λa.aa` | `λa.aaa` | `λa.aaaa` | `λa.aaaaa` | `λa.aaaaaa` |
| O | `a => b => b(a(b))` | `λa.aa` | `λa.a(aa)` | `λa.a(a(aa))` | `λa.a(a(a(aa)))` | `λa.a(a(a(a(aa))))` |
| [λabcd.ac] | `a => b => c => d => a(c)` | `λabc.b` | `λabcde.d` | `λabcdefg.f` | `λabcdefghi.h` | `λabcdefghijk.j` |
| [λabcd.ab] | `a => b => c => d => a(b)` | `λabc.a` | `λabcde.a` | `λabcdefg.a` | `λabcdefghi.a` | `λabcdefghijk.a` |
| [λabcd.aa] | `a => b => c => d => a(a)` | `λabcd.d` | `λabcdef.f` | `λabcdefgh.h` | `λabcdefghij.j` | `λabcdefghijkl.l` |
| [λabcdef.a] | `a => b => c => d => e => f => a` | `λabcdef.f` | `λabcdefghijk.k` | `λabcdefghijklmnop.p` | `λabcdefghijklmnopqrstu.u` | `λabcdefghijklmnopqrstuvwxyz.z` |
| [λabc.a(cc)] | `a => b => c => a(c(c))` | `λab.bb` | `λabc.cc` | `λabcd.dd` | `λabcde.ee` | `λabcdef.ff` |
| Q1 | `a => b => c => a(c(b))` | `λab.ba` | `λabc.c(ba)` | `λabcd.d(c(ba))` | `λabcde.e(d(c(ba)))` | `λabcdef.f(e(d(c(ba))))` |
| [λabc.a(ac)] | `a => b => c => a(a(c))` | `λab.b` | `λabc.c` | `λabcd.d` | `λabcde.e` | `λabcdef.f` |
| [λabc.a(ab)] | `a => b => c => a(a(b))` | `λab.a` | `λabcd.a` | `λabcdefgh.a` | `λabcdefghijklmnop.a` | `λabcdefghijklmnopqrstuvwxyzv26v27v28v29v30v31.a` |
| [λabc.a(aa)] | `a => b => c => a(a(a))` | `λabc.c` | `λabcd.d` | `λabcde.e` | `λabcdef.f` | `λabcdefg.g` |
| [λabcde.ad] | `a => b => c => d => e => a(d)` | `λabcd.c` | `λabcdefg.f` | `λabcdefghij.i` | `λabcdefghijklm.l` | `λabcdefghijklmnop.o` |
| [λabcde.ac] | `a => b => c => d => e => a(c)` | `λabcd.b` | `λabcdefg.e` | `λabcdefghij.h` | `λabcdefghijklm.k` | `λabcdefghijklmnop.n` |
| [λabcde.ab] | `a => b => c => d => e => a(b)` | `λabcd.a` | `λabcdefg.a` | `λabcdefghij.a` | `λabcdefghijklm.a` | `λabcdefghijklmnop.a` |
| [λabcde.aa] | `a => b => c => d => e => a(a)` | `λabcde.e` | `λabcdefgh.h` | `λabcdefghijk.k` | `λabcdefghijklmn.n` | `λabcdefghijklmnopq.q` |
| [λabcdefg.a] | `a => b => c => d => e => f => g => a` | `λabcdefg.g` | `λabcdefghijklm.m` | `λabcdefghijklmnopqrs.s` | `λabcdefghijklmnopqrstuvwxy.y` | `λabcdefghijklmnopqrstuvwxyzv26v27v28v29v30.v30` |
| [λab.abbb] | `a => b => a(b)(b)(b)` | `λa.aaa` | `λa.aaaaa` | `λa.aaaaaaa` | `λa.aaaaaaaaa` | `λa.aaaaaaaaaaa` |
| [λab.b(ab)b] | `a => b => b(a(b))(b)` | `λa.aaa` | `λa.a(aaa)a` | `λa.a(a(aaa)a)a` | `λa.a(a(a(aaa)a)a)a` | `λa.a(a(a(a(aaa)a)a)a)a` |
| [λab.bb(ab)] | `a => b => b(b)(a(b))` | `λa.aaa` | `λa.aa(aaa)` | `λa.aa(aa(aaa))` | `λa.aa(aa(aa(aaa)))` | `λa.aa(aa(aa(aa(aaa))))` |
| [λab.ab(bb)] | `a => b => a(b)(b(b))` | `λa.a(aa)` | `λa.a(aa)(aa)` | `λa.a(aa)(aa)(aa)` | `λa.a(aa)(aa)(aa)(aa)` | `λa.a(aa)(aa)(aa)(aa)(aa)` |
| [λab.b(abb)] | `a => b => b(a(b)(b))` | `λa.a(aa)` | `λa.a(a(aa)a)` | `λa.a(a(a(aa)a)a)` | `λa.a(a(a(a(aa)a)a)a)` | `λa.a(a(a(a(a(aa)a)a)a)a)` |
| [λab.b(b(ab))] | `a => b => b(b(a(b)))` | `λa.a(aa)` | `λa.a(a(a(aa)))` | `λa.a(a(a(a(a(aa)))))` | `λa.a(a(a(a(a(a(a(aa)))))))` | `λa.a(a(a(a(a(a(a(a(a(aa)))))))))` |
| [λabcd.add] | `a => b => c => d => a(d)(d)` | `λabc.cc` | `λabcd.dd` | `λabcde.ee` | `λabcdef.ff` | `λabcdefg.gg` |
| [λabcd.adc] | `a => b => c => d => a(d)(c)` | `λabc.cb` | `λabcd.db` | `λabcde.eb` | `λabcdef.fb` | `λabcdefg.gb` |
| [λabcd.adb] | `a => b => c => d => a(d)(b)` | `λabc.ca` | `λabcd.dc` | `λabcde.ed` | `λabcdef.fe` | `λabcdefg.gf` |
| [λabcd.acc] | `a => b => c => d => a(c)(c)` | `λabc.bb` | `λabcd.bb` | `λabcde.bb` | `λabcdef.bb` | `λabcdefg.bb` |
| [λabcd.acb] | `a => b => c => d => a(c)(b)` | `λabc.ba` | `λabcd.ab` | `λabcde.ba` | `λabcdef.ab` | `λabcdefg.ba` |
| jalt' | `a => b => c => d => a(b)(c)` | `λabc.ab` | `λabcd.ab` | `λabcde.ab` | `λabcdef.ab` | `λabcdefg.ab` |
| [λabcd.abb] | `a => b => c => d => a(b)(b)` | `λabc.aa` | `λabcd.aa` | `λabcde.aa` | `λabcdef.aa` | `λabcdefg.aa` |
| [λabcd.aac] | `a => b => c => d => a(a)(c)` | `λabc.b` | `λabcd.b` | `λabcde.b` | `λabcdef.b` | `λabcdefg.b` |
| [λabcd.aab] | `a => b => c => d => a(a)(b)` | `λabc.a` | `λabcdefg.e` | `λabcdefgh.f` | `λabcdefghi.g` | `λabcdefghij.h` |
| [λabcd.aaa] | `a => b => c => d => a(a)(a)` | `λabcd.d` | `λabcde.e` | `λabcdef.f` | `λabcdefg.g` | `λabcdefgh.h` |
| [λabcd.a(dd)] | `a => b => c => d => a(d(d))` | `λabc.cc` | `λabcde.ee` | `λabcdefg.gg` | `λabcdefghi.ii` | `λabcdefghijk.kk` |
| [λabcd.a(dc)] | `a => b => c => d => a(d(c))` | `λabc.cb` | `λabcde.ed` | `λabcdefg.gf` | `λabcdefghi.ih` | `λabcdefghijk.kj` |
| [λabcd.a(db)] | `a => b => c => d => a(d(b))` | `λabc.ca` | `λabcde.e(ca)` | `λabcdefg.g(e(ca))` | `λabcdefghi.i(g(e(ca)))` | `λabcdefghijk.k(i(g(e(ca))))` |
| [λabcd.a(cd)] | `a => b => c => d => a(c(d))` | `λab.b` | `λabcd.d` | `λabcdef.f` | `λabcdefgh.h` | `λabcdefghij.j` |
| [λabcd.a(cc)] | `a => b => c => d => a(c(c))` | `λabc.bb` | `λabcde.dd` | `λabcdefg.ff` | `λabcdefghi.hh` | `λabcdefghijk.jj` |
| [λabcd.a(cb)] | `a => b => c => d => a(c(b))` | `λabc.ba` | `λabcde.d(ba)` | `λabcdefg.f(d(ba))` | `λabcdefghi.h(f(d(ba)))` | `λabcdefghijk.j(h(f(d(ba))))` |
| [λabcd.a(bd)] | `a => b => c => d => a(b(d))` | `λab.a` | `λabcd.ac` | `λabcdef.ace` | `λabcdefgh.aceg` | `λabcdefghij.acegi` |
| [λabcd.a(bc)] | `a => b => c => d => a(b(c))` | `λabc.ab` | `λabcde.abd` | `λabcdefg.abdf` | `λabcdefghi.abdfh` | `λabcdefghijk.abdfhj` |
| [λabcd.a(ad)] | `a => b => c => d => a(a(d))` | `λabc.c` | `λabcde.e` | `λabcdefg.g` | `λabcdefghi.i` | `λabcdefghijk.k` |
| [λabcd.a(ac)] | `a => b => c => d => a(a(c))` | `λabc.b` | `λabcde.d` | `λabcdefg.f` | `λabcdefghi.h` | `λabcdefghijk.j` |
| [λabcd.a(aa)] | `a => b => c => d => a(a(a))` | `λabcd.d` | `λabcdef.f` | `λabcdefgh.h` | `λabcdefghij.j` | `λabcdefghijkl.l` |
| [λabcdef.ae] | `a => b => c => d => e => f => a(e)` | `λabcde.d` | `λabcdefghi.h` | `λabcdefghijklm.l` | `λabcdefghijklmnopq.p` | `λabcdefghijklmnopqrstu.t` |
| [λabcdef.ad] | `a => b => c => d => e => f => a(d)` | `λabcde.c` | `λabcdefghi.g` | `λabcdefghijklm.k` | `λabcdefghijklmnopq.o` | `λabcdefghijklmnopqrstu.s` |
| [λabcdef.ac] | `a => b => c => d => e => f => a(c)` | `λabcde.b` | `λabcdefghi.f` | `λabcdefghijklm.j` | `λabcdefghijklmnopq.n` | `λabcdefghijklmnopqrstu.r` |
| [λabcdef.ab] | `a => b => c => d => e => f => a(b)` | `λabcde.a` | `λabcdefghi.a` | `λabcdefghijklm.a` | `λabcdefghijklmnopq.a` | `λabcdefghijklmnopqrstu.a` |
| [λabcdef.aa] | `a => b => c => d => e => f => a(a)` | `λabcdef.f` | `λabcdefghij.j` | `λabcdefghijklmn.n` | `λabcdefghijklmnopqr.r` | `λabcdefghijklmnopqrstuv.v` |
| [λabcdefgh.a] | `a => b => c => d => e => f => g => h => a` | `λabcdefgh.h` | `λabcdefghijklmno.o` | `λabcdefghijklmnopqrstuv.v` | `λabcdefghijklmnopqrstuvwxyzv26v27v28.v28` | `λabcdefghijklmnopqrstuvwxyzv26v27v28v29v30v31v32v33v34v35.v35` |
| [λabc.accc] | `a => b => c => a(c)(c)(c)` | `λab.bbb` | `λab.bbbb` | `λab.bbbbb` | `λab.bbbbbb` | `λab.bbbbbbb` |
| [λabc.accb] | `a => b => c => a(c)(c)(b)` | `λab.bba` | `λab.bbba` | `λab.bbbba` | `λab.bbbbba` | `λab.bbbbbba` |
| [λabc.acbc] | `a => b => c => a(c)(b)(c)` | `λab.bab` | `λab.abab` | `λab.babab` | `λab.ababab` | `λab.bababab` |
| [λabc.acbb] | `a => b => c => a(c)(b)(b)` | `λab.baa` | `λab.abba` | `λab.baaba` | `λab.abbaba` | `λab.baababa` |
| W* | `a => b => c => a(b)(c)(c)` | `λab.abb` | `λab.abbb` | `λab.abbbb` | `λab.abbbbb` | `λab.abbbbbb` |

## 5. The bricks

Bracket abstraction rebuilt 1070 of 1070 birds from S, K and I. For the 383 birds whose cheapest S-K expression was found (at most 11 bricks), abstraction costs 7468 bricks and the cheapest expressions 3380.

571915 pairs of birds up to size 10; 82934 are proven not to be a basis (no bird that drops, or none that repeats). The others are ranked by the number of the 381 small birds they rebuild with at most 6 birds: {S, K} is number 29.

| pair | small birds rebuilt |
| --- | --- |
| `jalt` + `[λabc.acbb]` | 82 |
| `jalt` + `H` | 75 |
| `jalt` + `S'` | 73 |
| `[λabc.a]` + `S'` | 64 |
| `[λabcd.ab]` + `[λabc.acbb]` | 62 |
| `[λabcd.ab]` + `W*` | 61 |
| `[λabc.a]` + `H` | 55 |
| `[λabcd.ab]` + `H` | 55 |
| `K` + `H` | 54 |
| `jalt` + `W*` | 52 |
| `jalt` + `[λabc.acbc]` | 52 |
| `[λabc.a]` + `[λabc.acbb]` | 51 |
| `jalt'` + `[λabc.acbb]` | 50 |
| `[λabcd.a]` + `S'` | 50 |
| `jalt` + `W` | 48 |
| `[λabcd.ab]` + `S'` | 47 |
| `[λabcd.ac]` + `[λabc.acbb]` | 46 |
| `jalt` + `[λabc.accb]` | 45 |
| `[λabc.a]` + `[λabc.a(bc)b]` | 45 |
| `[λabcd.ba]` + `[λabc.acbb]` | 45 |

Of the 6000 best pairs, 26 are proven to be a basis: they rebuild S and K (expressions of at most 10 birds). The others are not decided.

| pair | sizes | S | K |
| --- | --- | --- | --- |
| `[λabc.a]` + `S` | 4 + 10 | S | S [λabc.a] [λabc.a] |
| `K` + `S` | 3 + 10 | S | K |
| `jalt` + `S` | 6 + 10 | S | jalt (S (S S) jalt) |
| `[λabcd.b]` + `S` | 5 + 10 | S | S ([λabcd.b] [λabcd.b]) [λabcd.b] |
| `[λabcd.adc]` + `S'` | 9 + 10 | S' (S' (S' [λabcd.adc] [λabcd.adc] ([λabcd.adc] S' [λabcd.adc]))) [λabcd.adc] | S' [λabcd.adc] [λabcd.adc] ([λabcd.adc] (S' (S' [λabcd.adc]) [λabcd.adc]) [λabcd.adc]) |
| `[λabcd.a]` + `S` | 5 + 10 | S | S (S [λabcd.a] [λabcd.a]) [λabcd.a] |
| `K` + `[λabc.bc(ac)]` | 3 + 10 | [λabc.bc(ac)] ([λabc.bc(ac)] K) [λabc.bc(ac)] (K [λabc.bc(ac)]) | K |
| `[λabc.b]` + `S` | 4 + 10 | S | [λabc.b] [λabc.b] |
| `[λabc.a]` + `[λabc.bc(ac)]` | 4 + 10 | [λabc.bc(ac)] ([λabc.bc(ac)] ([λabc.bc(ac)] [λabc.a] [λabc.a])) [λabc.bc(ac)] ([λabc.a] [λabc.bc(ac)] [λabc.a]) | [λabc.bc(ac)] [λabc.a] [λabc.a] |
| `[λabcde.a]` + `S` | 6 + 10 | S | S (S (S [λabcde.a] [λabcde.a]) [λabcde.a]) [λabcde.a] |
| `[λabcd.bc]` + `S` | 7 + 10 | S | [λabcd.bc] [λabcd.bc] (S (S S) ([λabcd.bc] [λabcd.bc])) |
| `[λabcde.b]` + `S` | 6 + 10 | S | S (S ([λabcde.b] [λabcde.b]) [λabcde.b]) [λabcde.b] |
| `[λabcd.ac]` + `S` | 7 + 10 | S | S ([λabcd.ac] S [λabcd.ac] (S S)) [λabcd.ac] |
| `[λabc.b]` + `[λabc.bc(ac)]` | 4 + 10 | [λabc.bc(ac)] ([λabc.bc(ac)] ([λabc.b] [λabc.b])) [λabc.bc(ac)] ([λabc.b] [λabc.b] [λabc.bc(ac)]) | [λabc.b] [λabc.b] |
| `[λabcd.adc]` + `[λabc.b(ac)c]` | 9 + 10 | [λabc.b(ac)c] [λabcd.adc] ([λabc.b(ac)c] [λabc.b(ac)c] ([λabc.b(ac)c] ([λabcd.adc] ([λabcd.adc] ([λabcd.adc] [λabc.b(ac)c]))))) | [λabc.b(ac)c] [λabcd.adc] ([λabcd.adc] ([λabcd.adc] ([λabcd.adc] [λabc.b(ac)c]) [λabcd.adc] [λabcd.adc]) [λabcd.adc]) |
| `[λabcd.bdc]` + `[λabc.bc(ac)]` | 9 + 10 | [λabcd.bdc] [λabcd.bdc] [λabc.bc(ac)] | [λabc.bc(ac)] ([λabcd.bdc] [λabcd.bdc]) ([λabcd.bdc] [λabcd.bdc] [λabcd.bdc] [λabcd.bdc]) |
| `[λabcd.bdc]` + `[λabc.b(ac)c]` | 9 + 10 | [λabc.b(ac)c] ([λabcd.bdc] [λabcd.bdc]) ([λabcd.bdc] [λabcd.bdc] ([λabcd.bdc] [λabcd.bdc] [λabcd.bdc] [λabc.b(ac)c])) | [λabc.b(ac)c] ([λabcd.bdc] [λabcd.bdc]) ([λabcd.bdc] [λabcd.bdc] ([λabcd.bdc] [λabcd.bdc] [λabcd.bdc] [λabcd.bdc])) |
| `[λabcde.c]` + `S` | 6 + 10 | S | S ([λabcde.c] [λabcde.c] [λabcde.c]) [λabcde.c] |
| `[λabcd.c]` + `S` | 5 + 10 | S | [λabcd.c] [λabcd.c] [λabcd.c] |
| `[λabcd.bdc]` + `S` | 9 + 10 | S | S S [λabcd.bdc] ([λabcd.bdc] [λabcd.bdc] [λabcd.bdc] [λabcd.bdc]) |
| `[λabcd.c]` + `[λabc.bc(ac)]` | 5 + 10 | [λabc.bc(ac)] ([λabc.bc(ac)] ([λabcd.c] [λabcd.c] [λabcd.c])) [λabc.bc(ac)] ([λabcd.c] [λabcd.c] [λabcd.c] [λabc.bc(ac)]) | [λabcd.c] [λabcd.c] [λabcd.c] |
| `[λabcde.bd]` + `S` | 8 + 10 | S | S S [λabcde.bd] ([λabcde.bd] [λabcde.bd] S [λabcde.bd] (S S)) |
| `[λabcdef.b]` + `S` | 7 + 10 | S | S (S (S S)) S (S S [λabcdef.b]) |
| `S'` + `[λabcde.aed]` | 10 + 10 | S' (S' (S' (S' (S' [λabcde.aed]) (S' [λabcde.aed] S')))) [λabcde.aed] | S' (S' (S' [λabcde.aed])) [λabcde.aed] |
| `[λabcdef.c]` + `S` | 7 + 10 | S | S (S ([λabcdef.c] [λabcdef.c] [λabcdef.c]) [λabcdef.c]) [λabcdef.c] |
| `[λabcdef.d]` + `S` | 7 + 10 | S | S ([λabcdef.d] [λabcdef.d] [λabcdef.d] [λabcdef.d]) [λabcdef.d] |

Single birds proven to be a basis: none found within the limits

### The smallest bases

A basis is **minimal** when no part of it is a basis: no measure in that. Every set of one, two or three of the 145 birds up to size 8 was tried. A set is a basis when it builds S and K; the search uses the normal forms that are birds up to size 11. A set is proven not to be a basis when none of its birds drops an argument, or none repeats one, or none has parentheses in its body (three theorems of Craig, in Curry and Feys, 1958), or none has three parameters or more (Statman, 1986).

| birds in a set | sets | hold a smaller basis | proven not a basis | minimal bases | not decided |
| --- | --- | --- | --- | --- | --- |
| 1 | 145 | 0 | 124 | 0 | 21 |
| 2 | 10440 | 0 | 6291 | 0 | 4149 |
| 3 | 497640 | 0 | 205571 | 506 | 291563 |

Functions are equal here when they give the same results (eta): 407 of the 506 bases hold no selector (a bird that gives back one of its arguments), and build K only as `a => b => c => d => a(c)(d)`. Without eta they are not bases (Craig).

A second opinion: the step-by-step reducer confirms the expressions of S and K of 373 of the 506 bases. For 133 more, an expression is too long for it, and the fast reducer confirms it on the whole expression at once. Contradicted: 0. Not finished: 0. The 60 with the shortest expressions (the others are in bases.json):

| basis | S | birds in S | K |
| --- | --- | --- | --- |
| `a => b => c => b(c)(c)` + `a => b => c => a(c)(b)` + `a => b => c => a(b(c))` | `B C (B ([λabc.bcc] [λabc.bcc]) (B (B C B)))` | 9 | `C (C (C [λabc.bcc] B) C)` |
| `a => b => c => a(c)(c)` + `a => b => c => a(c)(b)` + `a => b => c => a(b(c))` | `B C (B ([λabc.acc] [λabc.acc] [λabc.acc]) (B (B C B)))` | 10 | `C (C ([λabc.acc] B) C)` |
| `a => b => b(b)` + `a => b => c => a(c)(b)` + `a => b => c => a(b(c))` | `B C (C (B (KM KM) (C (B C B))))` | 10 | `C (C KM (B C C))` |
| `a => b => a(a)` + `a => b => c => a(c)(b)` + `a => b => c => a(b(c))` | `B C (C (B (C CKM CKM) (C (B C B))))` | 11 | `C (CKM (B C C))` |
| `a => b => c => a(c)(b)` + `a => b => c => a(b)(b)` + `a => b => c => a(b(c))` | `B C (B (C (B C [λabc.abb]) C) (B (B C B)))` | 12 | `C ([λabc.abb] B C)` |
| `a => b => b(b)` + `a => b => c => a(c)(b)` + `a => b => c => a(c(b))` | `C (Q1 C) (C (C (Q1 (KM KM)) (C Q1)))` | 10 | `C (C KM (C (Q1 C) C))` |
| `a => b => a(a)` + `a => b => c => a(c)(b)` + `a => b => c => a(c(b))` | `C (Q1 C) (C (C (Q1 (C CKM CKM)) (C Q1)))` | 11 | `C (CKM (C (Q1 C) C))` |
| `a => b => c => a(c)(b)` + `a => b => c => a(a)(b)` + `a => b => c => a(b(c))` | `B C (C (B (C (B C [λabc.aab]) C) (C (B C B))))` | 13 | `[λabc.aab] (B C C)` |
| `a => b => c => c(c)` + `a => b => c => a(c)(b)` + `a => b => c => a(b(c))` | `B C (C (B ([λabc.cc] [λabc.cc] [λabc.cc]) (C (B C B))))` | 11 | `C (C ([λabc.cc] [λabc.cc]) (B C C))` |
| `a => b => c => b(b)` + `a => b => c => a(c)(b)` + `a => b => c => a(b(c))` | `B C (C (B (C ([λabc.bb] [λabc.bb]) [λabc.bb]) (C (B C B))))` | 12 | `C ([λabc.bb] [λabc.bb] (B C C))` |
| `a => b => c => c(b)(b)` + `a => b => c => a(c)(b)` + `a => b => c => a(b(c))` | `B C (B (C ([λabc.cbb] [λabc.cbb])) (B (B C B)))` | 10 | `C (C (C (B C [λabc.cbb]) B) C)` |
| `a => b => c => c(a)(a)` + `a => b => c => a(c)(b)` + `a => b => c => a(b(c))` | `B C (B (C (C [λabc.caa] [λabc.caa])) (B (B C B)))` | 11 | `C (C (B C [λabc.caa]) B C)` |
| `a => b => c => b(a)(a)` + `a => b => c => a(c)(b)` + `a => b => c => a(b(c))` | `B C (B (C (C (B C [λabc.baa]) [λabc.baa])) (B (B C B)))` | 13 | `C (C [λabc.baa] B C)` |
| `a => b => b(b)` + `a => b => c => a(c)(b)` + `a => b => c => b(c(a))` | `C (C Q2 C) (C (C (C Q2 (KM KM)) Q2))` | 11 | `C (C KM (C (C Q2 C) C))` |
| `a => b => a(a)` + `a => b => c => a(c)(b)` + `a => b => c => b(c(a))` | `C (C Q2 C) (C (C (C Q2 (C CKM CKM)) Q2))` | 12 | `C (CKM (C (C Q2 C) C))` |
| `a => b => c => c(c)` + `a => b => c => a(c)(b)` + `a => b => c => a(c(b))` | `C (Q1 C) (C (C (Q1 ([λabc.cc] [λabc.cc] [λabc.cc])) (C Q1)))` | 11 | `C (C ([λabc.cc] [λabc.cc]) (C (Q1 C) C))` |
| `a => b => c => b(b)` + `a => b => c => a(c)(b)` + `a => b => c => a(c(b))` | `C (Q1 C) (C (C (Q1 (C ([λabc.bb] [λabc.bb]) [λabc.bb])) (C Q1)))` | 12 | `C ([λabc.bb] [λabc.bb] (C (Q1 C) C))` |
| `a => b => c => a(a)` + `a => b => c => a(c)(b)` + `a => b => c => a(b(c))` | `B C (C (B (C (C [λabc.aa] [λabc.aa]) [λabc.aa]) (C (B C B))))` | 13 | `C ([λabc.aa] (B C C) [λabc.aa])` |
| `a => b => c => c(c)(b)` + `a => b => c => a(c)(b)` + `a => b => c => a(b(c))` | `B C (C (B (C ([λabc.ccb] [λabc.ccb])) (C (B C B))))` | 11 | `C (C (B C [λabc.ccb]) (B C C))` |
| `a => b => c => c(c)(a)` + `a => b => c => a(c)(b)` + `a => b => c => a(b(c))` | `B C (C (B (C (C [λabc.cca] [λabc.cca])) (C (B C B))))` | 12 | `C (B C [λabc.cca]) (B C C)` |
| `a => b => c => b(c)(c)` + `a => b => c => a(c)(b)` + `a => b => c => a(c(b))` | `C (Q1 C) (C (Q1 ([λabc.bcc] [λabc.bcc])) (C (Q1 Q1)))` | 10 | `C (C (C [λabc.bcc] (C (Q1 C) Q1)) C)` |
| `a => b => c => b(b)(a)` + `a => b => c => a(c)(b)` + `a => b => c => a(b(c))` | `B C (C (B (C (C (B C [λabc.bba]) [λabc.bba])) (C (B C B))))` | 14 | `C [λabc.bba] (B C C)` |
| `a => b => c => a(c)(c)` + `a => b => c => a(c)(b)` + `a => b => c => a(c(b))` | `C (Q1 C) (C ([λabc.acc] (C (Q1 C) (Q1 Q1)) [λabc.acc]))` | 11 | `C (C ([λabc.acc] (C (Q1 C) Q1)) C)` |
| `a => b => c => a(c)(b)` + `a => b => c => a(b)(b)` + `a => b => c => a(c(b))` | `C (Q1 C) (C (C ([λabc.abb] (C (Q1 C) (Q1 Q1))) C))` | 12 | `C ([λabc.abb] (C (Q1 C) Q1) C)` |
| `a => b => c => a(c)(b)` + `a => b => c => a(a)(b)` + `a => b => c => a(c(b))` | `C (Q1 C) (C (C (Q1 (C (C (Q1 C) [λabc.aab]) C)) (C Q1)))` | 14 | `[λabc.aab] (C (Q1 C) C)` |
| `a => b => c => a(a)` + `a => b => c => a(c)(b)` + `a => b => c => a(c(b))` | `C (Q1 C) (C (C (Q1 (C (C [λabc.aa] [λabc.aa]) [λabc.aa])) (C Q1)))` | 13 | `C ([λabc.aa] (C (Q1 C) C) [λabc.aa])` |
| `a => b => c => d => d(d)` + `a => b => c => a(c)(b)` + `a => b => c => a(b(c))` | `B C (C (B ([λabcd.dd] [λabcd.dd] [λabcd.dd] [λabcd.dd]) (C (B C B))))` | 12 | `C (C ([λabcd.dd] [λabcd.dd] [λabcd.dd]) (B C C))` |
| `a => b => c => d => c(c)` + `a => b => c => a(c)(b)` + `a => b => c => a(b(c))` | `B C (C (B (C ([λabcd.cc] [λabcd.cc] [λabcd.cc]) [λabcd.cc]) (C (B C B))))` | 13 | `C ([λabcd.cc] [λabcd.cc] [λabcd.cc] (B C C))` |
| `a => b => c => b(c)(c)` + `a => b => c => a(c)(b)` + `a => b => c => b(a(c))` | `C Q C (C Q ([λabc.bcc] [λabc.bcc]) (C Q (C Q C (C Q))))` | 14 | `C (C (C [λabc.bcc] Q) C)` |
| `a => b => c => a(c)(c)` + `a => b => c => a(c)(b)` + `a => b => c => b(a(c))` | `C Q C (C Q ([λabc.acc] [λabc.acc] [λabc.acc]) (C Q (C Q C (C Q))))` | 15 | `C (C ([λabc.acc] Q) C)` |
| `a => b => c => a(c)(b)` + `a => b => c => a(c(c))` + `a => b => c => a(b(c))` | `B C (C (B (B C ([λabc.a(cc)] C C)) (C (B C B))))` | 13 | `C (C ([λabc.a(cc)] B) (B C C))` |
| `a => b => c => a(c)(b)` + `a => b => c => a(b(c))` + `a => b => c => a(b(b))` | `B C (C (B (B C (C ([λabc.a(bb)] C) C)) (C (B C B))))` | 14 | `C ([λabc.a(bb)] B (B C C))` |
| `a => b => b(b)` + `a => b => c => a(c)(b)` + `a => b => c => b(a(c))` | `C Q C (C (C Q (KM KM) (C (C Q C (C Q)))))` | 14 | `C (C KM (C Q C C))` |
| `a => b => a(a)` + `a => b => c => a(c)(b)` + `a => b => c => b(a(c))` | `C Q C (C (C Q (C CKM CKM) (C (C Q C (C Q)))))` | 15 | `C (CKM (C Q C C))` |
| `a => b => c => c(c)` + `a => b => c => a(c)(b)` + `a => b => c => b(c(a))` | `C (C Q2 C) (C (C (C Q2 ([λabc.cc] [λabc.cc] [λabc.cc])) Q2))` | 12 | `C (C ([λabc.cc] [λabc.cc]) (C (C Q2 C) C))` |
| `a => b => c => b(b)` + `a => b => c => a(c)(b)` + `a => b => c => b(c(a))` | `C (C Q2 C) (C (C (C Q2 (C ([λabc.bb] [λabc.bb]) [λabc.bb])) Q2))` | 13 | `C ([λabc.bb] [λabc.bb] (C (C Q2 C) C))` |
| `a => b => c => d => d(d)` + `a => b => c => a(c)(b)` + `a => b => c => a(c(b))` | `C (Q1 C) (C (C (Q1 ([λabcd.dd] [λabcd.dd] [λabcd.dd] [λabcd.dd])) (C Q1)))` | 12 | `C (C ([λabcd.dd] [λabcd.dd] [λabcd.dd]) (C (Q1 C) C))` |
| `a => b => c => d => c(c)` + `a => b => c => a(c)(b)` + `a => b => c => a(c(b))` | `C (Q1 C) (C (C (Q1 (C ([λabcd.cc] [λabcd.cc] [λabcd.cc]) [λabcd.cc])) (C Q1)))` | 13 | `C ([λabcd.cc] [λabcd.cc] [λabcd.cc] (C (Q1 C) C))` |
| `a => b => c => d => b(b)` + `a => b => c => a(c)(b)` + `a => b => c => a(b(c))` | `B C (C (B (C (C ([λabcd.bb] [λabcd.bb]) [λabcd.bb]) [λabcd.bb]) (C (B C B))))` | 14 | `C ([λabcd.bb] [λabcd.bb] (B C C) [λabcd.bb])` |
| `a => b => c => c(c)(b)` + `a => b => c => a(c)(b)` + `a => b => c => a(c(b))` | `C (Q1 C) (C (C (Q1 (C ([λabc.ccb] [λabc.ccb]))) (C Q1)))` | 11 | `C (C (C (Q1 C) [λabc.ccb]) (C (Q1 C) C))` |
| `a => b => c => c(c)(a)` + `a => b => c => a(c)(b)` + `a => b => c => a(c(b))` | `C (Q1 C) (C (C (Q1 (C (C [λabc.cca] [λabc.cca]))) (C Q1)))` | 12 | `C (C (Q1 C) [λabc.cca]) (C (Q1 C) C)` |
| `a => b => c => b(b)(a)` + `a => b => c => a(c)(b)` + `a => b => c => a(c(b))` | `C (Q1 C) (C (C (Q1 (C (C (C (Q1 C) [λabc.bba]) [λabc.bba]))) (C Q1)))` | 15 | `C [λabc.bba] (C (Q1 C) C)` |
| `a => b => c => b(a)(a)` + `a => b => c => a(c)(b)` + `a => b => c => a(c(b))` | `C (Q1 C) (C (C (C [λabc.baa] (C (Q1 C) (Q1 Q1))) [λabc.baa]))` | 13 | `C (C [λabc.baa] (C (Q1 C) Q1) C)` |
| `a => b => c => a(c)(b)` + `a => b => c => a(b)(b)` + `a => b => c => b(c(a))` | `C (C Q2 C) (C (C ([λabc.abb] (C (C Q2 (C Q2)) Q2)) C))` | 14 | `C (C (C Q2 [λabc.abb]) Q2) C` |
| `a => b => c => a(c)(b)` + `a => b => c => b(c(c))` + `a => b => c => a(b(c))` | `B C (C (B ([λabc.b(cc)] C (B C C)) (C (B C B))))` | 13 | `C (C (C [λabc.b(cc)] B) (B C C))` |
| `a => b => c => a(a)` + `a => b => c => a(c)(b)` + `a => b => c => b(c(a))` | `C (C Q2 C) (C (C (C Q2 (C (C [λabc.aa] [λabc.aa]) [λabc.aa])) Q2))` | 14 | `C ([λabc.aa] (C (C Q2 C) C) [λabc.aa])` |
| `a => b => c => d => b(b)` + `a => b => c => a(c)(b)` + `a => b => c => a(c(b))` | `C (Q1 C) (C (C (Q1 (C (C ([λabcd.bb] [λabcd.bb]) [λabcd.bb]) [λabcd.bb])) (C Q1)))` | 14 | `C ([λabcd.bb] [λabcd.bb] (C (Q1 C) C) [λabcd.bb])` |
| `a => b => c => d => a(a)` + `a => b => c => a(c)(b)` + `a => b => c => a(b(c))` | `B C (C (B (C (C (C [λabcd.aa] [λabcd.aa]) [λabcd.aa]) [λabcd.aa]) (C (B C B))))` | 15 | `C ([λabcd.aa] (B C C) [λabcd.aa] [λabcd.aa])` |
| `a => b => c => a(c)(b)` + `a => b => c => a(b)(b)` + `a => b => c => b(a(c))` | `C Q C (C (C ([λabc.abb] (C Q C (C (C Q (C Q C (C Q)))))) C))` | 18 | `C ([λabc.abb] Q C)` |
| `a => b => c => a(c)(b)` + `a => b => c => a(a)(b)` + `a => b => c => b(c(a))` | `C (C Q2 C) (C (C (C Q2 (C (C (C Q2 C) [λabc.aab]) C)) Q2))` | 16 | `[λabc.aab] (C (C Q2 C) C)` |
| `a => b => c => a(c)(b)` + `a => b => c => c(a(c))` + `a => b => c => a(b(c))` | `B C (C (B ([λabc.c(ac)] (B C C) C) (C (B C B))))` | 13 | `C (C ([λabc.c(ac)] (B C C)) (B C C))` |
| `a => b => c => a(c)(b)` + `a => b => c => b(a(b))` + `a => b => c => a(b(c))` | `B C (C (B (C ([λabc.b(ab)] (B C C)) C) (C (B C B))))` | 14 | `C ([λabc.b(ab)] (B C C) (B C C))` |
| `a => b => c => a(c)(b)` + `a => b => c => b(a(a))` + `a => b => c => a(b(c))` | `B C (C (B (B C (C (C [λabc.b(aa)] C) C)) (C (B C B))))` | 15 | `C (C [λabc.b(aa)] B (B C C))` |
| `a => b => c => a(c)(b)` + `a => b => c => a(b(c))` + `a => b => c => d => e => e(e)` | `B C (C (B ([λabcde.ee] C C C C) (C (B C B))))` | 13 | `C (C ([λabcde.ee] C C C) (B C C))` |
| `a => b => c => a(c)(b)` + `a => b => c => a(b(c))` + `a => b => c => d => e => d(d)` | `B C (C (B (C ([λabcde.dd] C C C) C) (C (B C B))))` | 14 | `C ([λabcde.dd] C C C (B C C))` |
| `a => b => c => c(c)` + `a => b => c => a(c)(b)` + `a => b => c => b(a(c))` | `C Q C (C (C Q ([λabc.cc] [λabc.cc] [λabc.cc]) (C (C Q C (C Q)))))` | 15 | `C (C ([λabc.cc] [λabc.cc]) (C Q C C))` |
| `a => b => c => b(b)` + `a => b => c => a(c)(b)` + `a => b => c => b(a(c))` | `C Q C (C (C Q (C ([λabc.bb] [λabc.bb]) [λabc.bb]) (C (C Q C (C Q)))))` | 16 | `C ([λabc.bb] [λabc.bb] (C Q C C))` |
| `a => b => c => d => d(d)` + `a => b => c => a(c)(b)` + `a => b => c => b(c(a))` | `C (C Q2 C) (C (C (C Q2 ([λabcd.dd] [λabcd.dd] [λabcd.dd] [λabcd.dd])) Q2))` | 13 | `C (C ([λabcd.dd] [λabcd.dd] [λabcd.dd]) (C (C Q2 C) C))` |
| `a => b => c => d => c(c)` + `a => b => c => a(c)(b)` + `a => b => c => b(c(a))` | `C (C Q2 C) (C (C (C Q2 (C ([λabcd.cc] [λabcd.cc] [λabcd.cc]) [λabcd.cc])) Q2))` | 14 | `C ([λabcd.cc] [λabcd.cc] [λabcd.cc] (C (C Q2 C) C))` |
| `a => b => c => d => a(a)` + `a => b => c => a(c)(b)` + `a => b => c => a(c(b))` | `C (Q1 C) (C (C (Q1 (C (C (C [λabcd.aa] [λabcd.aa]) [λabcd.aa]) [λabcd.aa])) (C Q1)))` | 15 | `C ([λabcd.aa] (C (Q1 C) C) [λabcd.aa] [λabcd.aa])` |

### Two worlds with nothing left undecided

A linear bird uses each of its parameters once; an affine bird, at most once. For a set of such birds, Broda and Damas (1997, theorems 3.7 and 4.4) give conditions that are necessary and sufficient to be a basis of the linear world, or of the affine one: every set below is decided. A basis here is theirs, without eta: the set builds each bird itself, not a longer function that behaves the same.

**The linear world**: 120 birds with at most 4 parameters.

| birds in a set | sets | hold a smaller basis | minimal bases | proven not a basis |
| --- | --- | --- | --- | --- |
| 1 | 120 | 0 | 0 | 120 |
| 2 | 7140 | 0 | 18 | 7122 |
| 3 | 280840 | 1971 | 2396 | 276473 |

Its 18 smallest bases (18 shown, all of them in bases.json):

- `a => a` + `a => b => c => d => c(b(d)(a))`
- `a => a` + `a => b => c => d => c(a(d)(b))`
- `a => a` + `a => b => c => d => b(c(d)(a))`
- `a => a` + `a => b => c => d => b(a(d)(c))`
- `a => a` + `a => b => c => d => a(c(d)(b))`
- `a => a` + `a => b => c => d => a(b(d)(c))`
- `a => a` + `a => b => c => d => c(d)(b(a))`
- `a => a` + `a => b => c => d => c(d)(a(b))`
- `a => a` + `a => b => c => d => b(d)(c(a))`
- `a => a` + `a => b => c => d => b(d)(a(c))`
- `a => a` + `a => b => c => d => a(d)(c(b))`
- `a => a` + `a => b => c => d => a(d)(b(c))`
- `a => a` + `a => b => c => d => c(b(d))(a)`
- `a => a` + `a => b => c => d => c(a(d))(b)`
- `a => a` + `a => b => c => d => b(c(d))(a)`
- `a => a` + `a => b => c => d => b(a(d))(c)`
- `a => a` + `a => b => c => d => a(c(d))(b)`
- `a => a` + `a => b => c => d => a(b(d))(c)`

**The affine world**: 184 birds with at most 4 parameters.

| birds in a set | sets | hold a smaller basis | minimal bases | proven not a basis |
| --- | --- | --- | --- | --- |
| 1 | 184 | 0 | 0 | 184 |
| 2 | 16836 | 0 | 120 | 16716 |
| 3 | 1021384 | 20634 | 40672 | 960078 |

Its 120 smallest bases (20 shown, all of them in bases.json):

- `a => b => b` + `a => b => c => d => c(b(d)(a))`
- `a => b => b` + `a => b => c => d => c(a(d)(b))`
- `a => b => b` + `a => b => c => d => b(c(d)(a))`
- `a => b => b` + `a => b => c => d => b(a(d)(c))`
- `a => b => b` + `a => b => c => d => a(c(d)(b))`
- `a => b => b` + `a => b => c => d => a(b(d)(c))`
- `a => b => b` + `a => b => c => d => c(d)(b(a))`
- `a => b => b` + `a => b => c => d => c(d)(a(b))`
- `a => b => b` + `a => b => c => d => b(d)(c(a))`
- `a => b => b` + `a => b => c => d => b(d)(a(c))`
- `a => b => b` + `a => b => c => d => a(d)(c(b))`
- `a => b => b` + `a => b => c => d => a(d)(b(c))`
- `a => b => b` + `a => b => c => d => c(b(d))(a)`
- `a => b => b` + `a => b => c => d => c(a(d))(b)`
- `a => b => b` + `a => b => c => d => b(c(d))(a)`
- `a => b => b` + `a => b => c => d => b(a(d))(c)`
- `a => b => b` + `a => b => c => d => a(c(d))(b)`
- `a => b => b` + `a => b => c => d => a(b(d))(c)`
- `a => b => a` + `a => b => c => d => c(d)(b(a))`
- `a => b => a` + `a => b => c => d => c(d)(a(b))`


## 6. The birds without a name

356 of the 381 birds up to size 9 have no name.

What a bird adds to S and K (the small birds rebuilt with at most 7 birds), named or not:

| bird | definition | size | effects | made by | from the aviary | image | adds to S, K |
| --- | --- | --- | --- | --- | --- | --- | --- |
| C | `a => b => c => a(c)(b)` | 8 | C | prime | 1 | 10252 | 126 |
| [λabcd.adc] | `a => b => c => d => a(d)(c)` | 9 | CK | jalt C | 2 | 3199 | 120 |
| [λabcd.adb] | `a => b => c => d => a(d)(b)` | 9 | CK | B jalt C | 2 | 3199 | 114 |
| [λabcd.acb] | `a => b => c => d => a(c)(b)` | 9 | CK | C (M B [λabc.ba]) | 2 | 3199 | 111 |
| B | `a => b => c => a(b(c))` | 8 | B | prime | 1 | 1210 | 98 |
| [λabcd.bda] | `a => b => c => d => b(d)(a)` | 9 | CK | B jalt R | 2 | 0 | 90 |
| [λabcd.a(bd)] | `a => b => c => d => a(b(d))` | 9 | BK | B jalt B | 2 | 435 | 87 |
| Q | `a => b => c => b(a(c))` | 8 | BC | prime | 1 | 9 | 86 |
| [λabcd.ba] | `a => b => c => d => b(a)` | 7 | CK | prime | 3 | 0 | 80 |
| [λabcd.acc] | `a => b => c => d => a(c)(c)` | 9 | KW | jalt [λabc.abb] | 3 | 1070 | 78 |
| [λabc.ba] | `a => b => c => b(a)` | 6 | CK | prime | 2 | 0 | 75 |
| [λabcd.b(ac)] | `a => b => c => d => b(a(c))` | 9 | BCK | C (M B jalt) | 3 | 9 | 75 |
| [λabcd.abb] | `a => b => c => d => a(b)(b)` | 9 | KW | B jalt [λabc.abb] | 3 | 1070 | 74 |
| [λabcd.b(ad)] | `a => b => c => d => b(a(d))` | 9 | BCK | B jalt Q | 2 | 9 | 74 |
| [λabc.abb] | `a => b => c => a(b)(b)` | 8 | KW | prime | 2 | 3213 | 72 |
| [λabcd.a(bc)] | `a => b => c => d => a(b(c))` | 9 | BK | M B jalt | 2 | 435 | 71 |
| [λabc.b(aa)] | `a => b => c => b(a(a))` | 8 | BCKW | L [λabc.ba] | 3 | 0 | 70 |
| [λabc.a(ab)] | `a => b => c => a(a(b))` | 8 | BKW | prime | 3 | 1172 | 69 |
| [λabcd.bca] | `a => b => c => d => b(c)(a)` | 9 | CK | M B [λabc.ba] | 2 | 0 | 69 |
| T | `a => b => b(a)` | 5 | C | prime | 1 | 0 | 68 |

The unnamed primes:

| bird | definition | size | effects | made by | from the aviary | image | adds to S, K |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [λabc.a] | `a => b => c => a` | 4 | K | prime | 2 | 1070 | 30 |
| [λabcd.a] | `a => b => c => d => a` | 5 | K | prime | 2 | 381 | 38 |
| [λa.aaa] | `a => a(a)(a)` | 6 | W | prime | 2 | 1403 | 25 |
| [λa.a(aa)] | `a => a(a(a))` | 6 | BW | prime | 2 | 3217 | 32 |
| [λabc.ca] | `a => b => c => c(a)` | 6 | CK | prime | 2 | 0 | 34 |
| [λabc.ba] | `a => b => c => b(a)` | 6 | CK | prime | 2 | 0 | 75 |
| [λabc.aa] | `a => b => c => a(a)` | 6 | KW | prime | 2 | 1070 | 26 |
| [λabcde.a] | `a => b => c => d => e => a` | 6 | K | prime | 3 | 145 | 33 |
| [λab.bba] | `a => b => b(b)(a)` | 7 | CW | prime | 2 | 0 | 27 |
| [λab.bab] | `a => b => b(a)(b)` | 7 | CW | prime | 2 | 0 | 19 |
| [λab.aba] | `a => b => a(b)(a)` | 7 | W | prime | 2 | 3268 | 30 |
| [λab.b(ba)] | `a => b => b(b(a))` | 7 | BCW | prime | 2 | 0 | 39 |
| [λab.b(aa)] | `a => b => b(a(a))` | 7 | BCW | prime | 2 | 0 | 65 |
| [λab.a(ba)] | `a => b => a(b(a))` | 7 | BW | prime | 2 | 3213 | 34 |
| [λab.a(ab)] | `a => b => a(a(b))` | 7 | BW | prime | 2 | 3433 | 61 |
| [λabcd.ba] | `a => b => c => d => b(a)` | 7 | CK | prime | 3 | 0 | 80 |
| [λabcd.ab] | `a => b => c => d => a(b)` | 7 | K | prime | 2 | 1070 | 59 |
| [λabc.bba] | `a => b => c => b(b)(a)` | 8 | CKW | prime | 2 | 0 | 39 |
| [λabc.bab] | `a => b => c => b(a)(b)` | 8 | CKW | prime | 3 | 0 | 31 |
| [λabc.baa] | `a => b => c => b(a)(a)` | 8 | CKW | prime | 2 | 0 | 48 |
| [λabc.abb] | `a => b => c => a(b)(b)` | 8 | KW | prime | 2 | 3213 | 72 |
| [λabc.aba] | `a => b => c => a(b)(a)` | 8 | KW | prime | 2 | 3213 | 24 |
| [λabc.b(ba)] | `a => b => c => b(b(a))` | 8 | BCKW | prime | 3 | 0 | 50 |
| [λabc.b(ab)] | `a => b => c => b(a(b))` | 8 | BCKW | prime | 2 | 9 | 45 |
| [λabc.a(bb)] | `a => b => c => a(b(b))` | 8 | BKW | prime | 2 | 1210 | 58 |
| [λabc.a(ba)] | `a => b => c => a(b(a))` | 8 | BKW | prime | 3 | 1070 | 45 |
| [λabc.a(ab)] | `a => b => c => a(a(b))` | 8 | BKW | prime | 3 | 1172 | 69 |
| [λabcde.ba] | `a => b => c => d => e => b(a)` | 8 | CK | prime | 3 | 0 | 56 |
| [λabcde.ab] | `a => b => c => d => e => a(b)` | 8 | K | prime | 3 | 381 | 44 |

The unnamed birds that 3 known birds do not make, smallest first:

| bird | definition | size | effects | made by | from the aviary | image | adds to S, K |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [λabcdef.c] | `a => b => c => d => e => f => c` | 7 | K | [λabc.a] [λabcd.a] | > 3 | 1 | 28 |
| [λabcdef.b] | `a => b => c => d => e => f => b` | 7 | K | K [λabcde.a] | > 3 | 1 | 27 |
| [λabc.b(bb)] | `a => b => c => b(b(b))` | 8 | BKW | K (jalt [λa.a(aa)]) | > 3 | 1 | 18 |
| [λabcde.ec] | `a => b => c => d => e => e(c)` | 8 | CK | [λabc.a] [λabc.ca] | > 3 | 1 | 19 |
| [λabcde.eb] | `a => b => c => d => e => e(b)` | 8 | CK | K (jalt [λabc.ca]) | > 3 | 1 | 21 |
| [λabcde.da] | `a => b => c => d => e => d(a)` | 8 | CK | [λabcd.ab] [λabc.ba] | > 3 | 0 | 14 |
| [λabcde.ca] | `a => b => c => d => e => c(a)` | 8 | CK | jalt [λabcd.ba] | > 3 | 0 | 40 |
| [λabcdefg.e] | `a => b => c => d => e => f => g => e` | 8 | K | [λa.a(aa)] [λabc.a] | > 3 | 1 | 5 |
| [λabcdefg.c] | `a => b => c => d => e => f => g => c` | 8 | K | [λabc.a] [λabcde.a] | > 3 | 1 | 21 |
| [λabcdefg.b] | `a => b => c => d => e => f => g => b` | 8 | K | K (jalt [λabcde.a]) | > 3 | 1 | 22 |
| [λabcdefg.a] | `a => b => c => d => e => f => g => a` | 8 | K | [λab.a(ab)] [λabcd.a] | > 3 | 28 | 18 |
| [λab.b(bb)b] | `a => b => b(b(b))(b)` | 9 | BKW | K (W [λa.a(aa)]) | > 3 | 1 | 7 |
| [λab.bb(ba)] | `a => b => b(b)(b(a))` | 9 | BCW | C (W (L B)) | > 3 | 0 | 35 |
| [λab.a(aa)a] | `a => b => a(a(a))(a)` | 9 | BKW | [λabc.abb] [λa.a(aa)] | > 3 | 1118 | 11 |
| [λab.b(bba)] | `a => b => b(b(b)(a))` | 9 | BCW | B O [λab.bba] | > 3 | 0 | 18 |
| [λab.b(b(bb))] | `a => b => b(b(b(b)))` | 9 | BKW | K (O [λa.a(aa)]) | > 3 | 1 | 8 |
| [λab.b(b(ba))] | `a => b => b(b(b(a)))` | 9 | BCW | B O [λab.b(ba)] | > 3 | 0 | 22 |
| [λab.b(a(ba))] | `a => b => b(a(b(a)))` | 9 | BCW | B O [λab.a(ba)] | > 3 | 0 | 29 |
| [λab.a(a(aa))] | `a => b => a(a(a(a)))` | 9 | BKW | [λabc.b(ab)] [λa.a(aa)] | > 3 | 3213 | 12 |
| [λabcd.dcd] | `a => b => c => d => d(c)(d)` | 9 | CKW | [λabc.a] [λab.bab] | > 3 | 1 | 5 |

The unnamed birds with the widest image:

| bird | definition | size | effects | made by | from the aviary | image | adds to S, K |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [λab.a(bb)b] | `a => b => a(b(b))(b)` | 9 | BW | B W L | 2 | 3909 | 54 |
| [λab.ab(bb)] | `a => b => a(b)(b(b))` | 9 | BW | C (W (L F)) | 2 | 3909 | 64 |
| [λab.a(ab)] | `a => b => a(a(b))` | 7 | BW | prime | 2 | 3433 | 61 |
| [λab.a(ab)b] | `a => b => a(a(b))(b)` | 9 | BW | B W [λab.a(ab)] | 2 | 3420 | 47 |
| [λab.a(abb)] | `a => b => a(a(b)(b))` | 9 | BW | W ([λab.aba] Q W) | 3 | 3362 | 42 |
| [λab.a(a(ab))] | `a => b => a(a(a(b)))` | 9 | BW | W (M B [λab.a(ab)]) | 3 | 3341 | 49 |
| [λab.a(aba)] | `a => b => a(a(b)(a))` | 9 | BW | W (M B [λab.a(ba)]) | 3 | 3315 | 25 |
| [λab.aba] | `a => b => a(b)(a)` | 7 | W | prime | 2 | 3268 | 30 |
| [λab.a(bbb)] | `a => b => a(b(b)(b))` | 9 | BW | Q [λa.aaa] | 3 | 3265 | 23 |
| [λab.a(b(bb))] | `a => b => a(b(b(b)))` | 9 | BW | Q [λa.a(aa)] | 3 | 3265 | 30 |
| [λab.ab(aa)] | `a => b => a(b)(a(a))` | 9 | BW | W (L R) | 3 | 3248 | 24 |
| [λab.a(aab)] | `a => b => a(a(a)(b))` | 9 | BW | W (L Q) | 3 | 3240 | 21 |
| [λab.a(a(bb))] | `a => b => a(a(b(b)))` | 9 | BW | C (L [λab.b(ba)]) | 3 | 3237 | 51 |
| [λa.a(aaa)] | `a => a(a(a)(a))` | 8 | BW | O [λa.aaa] | 2 | 3224 | 14 |
| [λa.a(a(aa))] | `a => a(a(a(a)))` | 8 | BW | O [λa.a(aa)] | 3 | 3224 | 16 |
| [λa.a(aa)] | `a => a(a(a))` | 6 | BW | prime | 2 | 3217 | 32 |
| [λab.a(b(ab))] | `a => b => a(b(a(b)))` | 9 | BW | W ([λab.aba] Q O) | 3 | 3215 | 19 |
| [λab.a(ba)] | `a => b => a(b(a))` | 7 | BW | prime | 2 | 3213 | 34 |
| [λab.a(aa)] | `a => b => a(a(a))` | 7 | BKW | jalt [λa.a(aa)] | 3 | 3213 | 29 |
| [λabc.acc] | `a => b => c => a(c)(c)` | 8 | KW | jalt W | 2 | 3213 | 47 |

## 7. Beyond the proper combinators

| size | closed terms | proven loops | not decided | proper normal forms so far | other normal forms so far | known | first loops | first not decided |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2 | 1 | 0 | 0 | 1 | 0 |  |  |  |
| 3 | 2 | 0 | 0 | 3 | 0 |  |  |  |
| 4 | 4 | 0 | 0 | 7 | 0 |  |  |  |
| 5 | 13 | 0 | 0 | 14 | 2 |  |  |  |
| 6 | 42 | 0 | 0 | 28 | 11 |  |  |  |
| 7 | 139 | 0 | 0 | 62 | 44 |  |  |  |
| 8 | 506 | 0 | 0 | 145 | 168 |  |  |  |
| 9 | 1915 | 1 | 0 | 381 | 613 | Ω | `(a => a(a))(a => a(a))` |  |
| 10 | 7558 | 2 | 1 | 1070 | 2310 |  | `(a => b => a(a))(a => a(a))` `a => (b => b(b))(b => b(b))` | `(a => a(a))(a => b => a(a))` |
| 11 | 31092 | 5 | 5 | 3217 | 8845 |  | `a => (b => c => b(b))(b => b(b))` `a => b => (c => c(c))(c => c(c))` | `(a => a(a))(a => a(a(a)))` `(a => a(a))(a => a(a)(a))` |
| 12 | 132170 | 49 | 22 | 10333 | 34808 |  | `(a => a(a))(a => a(a))(a => a)` `(a => a)((a => a(a))(a => a(a)))` | `(a => a(a))(a => a(a(b => a)))` `(a => a(a))(a => a((b => b)(a)))` |

## 8. The inventory

381 birds and their 145161 products. On 20000 random programs, 17097 have a normal form within the budget, and the table gives the same normal form as the reducer for every one of them.
