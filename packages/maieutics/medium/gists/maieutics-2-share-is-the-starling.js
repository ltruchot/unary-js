// Maieutics of computers 2/3
// helpers
const log = (...a) => console.log(...a);

const compose = (a) => (b) => (c) => a(b(c));
const flip = (a) => (b) => (c) => a(c)(b);
const self_apply = (a) => a(a);
const quizzical = (a) => (b) => (c) => b(c(a));

const share = compose(flip)(flip(compose(self_apply)(quizzical)));

const f = (a) => (b) => `f(${a})(${b})`;
const g = (a) => `g(${a})`;
log(share(f)(g)("x")); // f(x)(g(x))
