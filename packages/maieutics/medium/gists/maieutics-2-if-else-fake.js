// Maieutics of computers 2/3
// helpers
const log = (...a) => console.log(...a);

const ifElse = (cond) => (f) => (g) => (a) => (cond(a) ? f(a) : g(a));
