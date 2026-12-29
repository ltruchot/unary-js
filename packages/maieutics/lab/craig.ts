import { readFileSync } from "node:fs";
import { classify } from "../src/classify.ts";
import { isEligible, subsets } from "../src/cores.ts";
import { gridUpTo } from "../src/grid.ts";
import { parseArrow } from "../src/syntax.ts";

const bases = JSON.parse(readFileSync("results/bases.json", "utf8")).minimal.bases;
const profile = (js: string) => classify(parseArrow(js));
let noGroup = 0,
  noSelector = 0;
for (const b of bases) {
  const ps = b.definitions.map(profile);
  if (!ps.some((p: { groups: boolean }) => p.groups)) noGroup += 1;
  if (!ps.some((p: { leaves: number }) => p.leaves === 1)) noSelector += 1;
}
console.log(
  bases.length,
  "bases; without a bird that groups:",
  noGroup,
  "; without a selector:",
  noSelector,
);
const pool = gridUpTo(8).birds;
const groups = pool.map((b) => classify(b.term).groups);
for (const k of [1, 2, 3]) {
  const eligible = subsets(pool.map((b) => b.id))(k).filter((s) => isEligible(pool)(s));
  console.log(
    k,
    "not ruled out today:",
    eligible.length,
    "; with no bird that groups:",
    eligible.filter((s) => !s.some((id) => groups[id])).length,
  );
}
