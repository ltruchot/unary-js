// Maieutics of computers 2/3
// helpers
const log = (...a) => console.log(...a);

const tern = (a) => (b) => (c) => (d) => (e) => a(b(e))(c)(d)(e);

const choose = (cond) => (yes) => (no) => (cond ? yes : no);
const isEven = (n) => n % 2 === 0;
const half = (n) => n / 2;
const triple = (n) => 3 * n + 1;

const ifElse = tern(choose);
log(ifElse(isEven)(half)(triple)(10)); // 5
log(ifElse(isEven)(half)(triple)(27)); // 82
