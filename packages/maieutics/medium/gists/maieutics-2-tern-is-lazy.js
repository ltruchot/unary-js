// Maieutics of computers 2/3
// helpers
const log = (...a) => console.log(...a);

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
