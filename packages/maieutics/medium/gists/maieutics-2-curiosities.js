// Maieutics of computers 2/3
// helpers
const log = (...a) => console.log(...a);

const cuckoo = (a) => (b) => a(a(b));
const pigeon = (a) => (b) => a(b)(a);
const lyrebird = (a) => a(a)(a);
const shout = (a) => `${a}!`;
const countdown = (n) => (self) => (n === 0 ? "liftoff" : `${n} ${self(n - 1)(self)}`);

log(cuckoo(shout)("x")); // x!!
log(cuckoo(cuckoo)(shout)("x")); // x!!!!
log(pigeon(countdown)(3)); // 3 2 1 liftoff
