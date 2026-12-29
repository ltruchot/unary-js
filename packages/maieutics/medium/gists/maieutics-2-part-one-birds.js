// Maieutics of computers 2/3
// helpers
const log = (...a) => console.log(...a);

const identity = (a) => a;
const left = (a) => (_) => a;
const self_apply = (a) => a(a);
const partial = (a) => (b) => a(b);
const store = (a) => (b) => b(a);
