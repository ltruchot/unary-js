import { skIds } from "./bricks.ts";
import { scoreSets } from "./campaign.ts";
import type { Settings, Table } from "./campaign.ts";
import { closure } from "./derive.ts";
import { gridUpTo } from "./grid.ts";
import { knownBirds } from "./known.ts";
import { birdRow } from "./more-reports.ts";
import type { BirdRow } from "./more-reports.ts";

// The step of the campaign about each small bird: how far it is from the known birds, and
// what it adds to S and K.

const AVIARY = { maxCost: 3, maxEntries: 400_000 };
const BOOST = { maxCost: 7, maxEntries: 20_000 };

export const birdsReport =
  (settings: Settings) =>
  async (products: Table): Promise<readonly BirdRow[]> => {
    const candidates = gridUpTo(settings.targetSize).birds;
    const aviary = closure({
      base: knownBirds
        .filter((bird) => bird.proper && bird.normal !== undefined)
        .map((bird) => ({ name: bird.symbol, term: bird.term })),
      budget: settings.budget,
      ...AVIARY,
    });
    const sk = skIds(gridUpTo(settings.poolSize));
    // The birds up to `targetSize` have the same ids in the pool: a grid is sorted by size.
    const [baseline, ...boosted] = await scoreSets(settings)({
      sets: [sk, ...candidates.map((bird) => [...sk, bird.id])],
      ...BOOST,
    });
    const row = birdRow({
      products,
      aviaryCost: (bird) => aviary.get(bird.key)?.cost,
      boost: (bird) => (boosted[bird.id]?.covered ?? 0) - (baseline?.covered ?? 0),
    });
    return candidates.map((bird) => row(bird));
  };
