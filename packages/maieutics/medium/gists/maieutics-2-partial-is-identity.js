// Maieutics of computers 2/3
// helpers
const log = (...a) => console.log(...a);

const identity = (a) => a;
const partial = (a) => (b) => a(b);
const shout = (a) => `${a}!`;

log(partial(shout)("hey")); // hey!
log(identity(shout)("hey")); // hey!
