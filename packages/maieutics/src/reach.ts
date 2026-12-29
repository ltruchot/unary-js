// Is a target a sum of given integer vectors, each used any number of times? This is what
// "a linear Diophantine system has a solution in natural numbers" asks, and it is decided
// here, not searched up to a guess.
//
// The Steinitz lemma: vectors of dimension d whose sum is S can be put in an order where
// every partial sum stays within d times their largest norm of the straight line from 0 to
// S. So if the target is a sum at all, it is reached by a walk that never leaves a box
// around 0, and the walks inside that box are finitely many. (Steinitz, 1913; used this way
// by Eisenbrand and Weismantel, 2018.)

type Vector = readonly number[];

const norm = (vector: Vector): number => Math.max(0, ...vector.map((value) => Math.abs(value)));

const plus =
  (one: Vector) =>
  (other: Vector): Vector =>
    [...one.entries()].map(([rank, value]) => value + (other[rank] ?? 0));

/** The walk: every point of the box reached from 0 by adding steps. */
class Walk {
  private readonly seen = new Set<string>();
  private readonly steps: readonly Vector[];
  private readonly radius: number;

  public constructor(options: { readonly steps: readonly Vector[]; readonly radius: number }) {
    this.steps = options.steps.filter((step) => norm(step) > 0);
    this.radius = options.radius;
  }

  public reaches(target: Vector): boolean {
    const wanted = target.join(" ");
    let frontier: Vector[] = [target.map(() => 0)];
    this.seen.add(frontier.map((point) => point.join(" ")).join(""));
    while (frontier.length > 0 && !this.seen.has(wanted)) {
      frontier = frontier.flatMap((point) => this.around(point));
    }
    return this.seen.has(wanted);
  }

  /** The points of the box one step away that were not seen yet. */
  private around(point: Vector): Vector[] {
    const fresh: Vector[] = [];
    for (const step of this.steps) {
      const next = plus(point)(step);
      const text = next.join(" ");
      if (norm(next) <= this.radius && !this.seen.has(text)) {
        this.seen.add(text);
        fresh.push(next);
      }
    }
    return fresh;
  }
}

/** Is `target` a sum of `steps`, each taken zero times or more? */
export const isSumOf =
  (steps: readonly Vector[]) =>
  (target: Vector): boolean => {
    const largest = Math.max(0, ...steps.map((step) => norm(step)));
    const radius = target.length * (largest + norm(target)) + norm(target);
    return new Walk({ steps, radius }).reaches(target);
  };
