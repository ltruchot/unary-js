// Maieutics of computers 2/3
// helpers
const log = (...a) => console.log(...a);

const tern = (a) => (b) => (c) => (d) => (e) => a(b(e))(c)(d)(e);
const identity = (a) => a;
const yes = (a) => (_) => a;
const no = (_) => (b) => b;
const then = (_) => "then";
const otherwise = (_) => "else";

log(tern(identity)(identity)(then)(otherwise)(yes)); // then
log(tern(identity)(identity)(then)(otherwise)(no)); // else
