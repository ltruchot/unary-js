import { findAtoms } from "../src/atoms.ts";
import { label } from "../src/bases.ts";
import { gridUpTo } from "../src/grid.ts";
import { findPrimes } from "../src/primes.ts";

const budget = { steps: 300, nodes: 60 };
const through = Number(process.argv[2] ?? 11);
const upTo = Number(process.argv[3] ?? 10);
const t = performance.now();
const found = findAtoms({ through, upTo, budget });
const { birds } = gridUpTo(through);
console.log(Math.round(performance.now() - t), "ms;", found.atoms.length, "atoms");
for (const c of found.cells)
  console.log(
    `(${c.params},${c.leaves}) birds ${c.birds} atoms ${c.atoms} saturated ${c.saturated}`,
  );
const primes = new Set(findPrimes({ through, budget }).primes.map((p) => p.id));
const ids = new Set(found.atoms.map((a) => a.id));
console.log(
  "primes that are atoms:",
  [...primes].filter((id) => ids.has(id)).length,
  "of",
  primes.size,
);
console.log(
  "atoms not prime:",
  found.atoms
    .filter((a) => !primes.has(a.id))
    .map((a) => label(birds[a.id]))
    .join(" ")
    .slice(0, 3000),
);
console.log(
  "checked",
  JSON.stringify(found.checked),
  JSON.stringify(findPrimes({ through, budget }).checked),
);
