// Maieutics of computers 2/3
// helpers
const log = (...a) => console.log(...a);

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
