import { isEligible, subsets } from "../src/cores.ts";
import { gridUpTo } from "../src/grid.ts";

const pool = gridUpTo(8).birds;
const ids = pool.map((b) => b.id);
for (const k of [1, 2, 3]) {
  const eligible = subsets(ids)(k).filter((s) => isEligible(pool)(s));
  const low = eligible.filter((s) => s.every((id) => (pool[id]?.params ?? 9) < 3));
  console.log(k, "eligible", eligible.length, "all of order < 3:", low.length);
}
