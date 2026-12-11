import { describe, expect, test } from "bun:test";
import { createRng, type Rng, type RngState, restoreRng } from "../../src/core/rng";

const SEEDS = [0, 1, 2, 42, 4242] as const;

function take(rng: Rng, count: number): number[] {
  const values: number[] = [];
  for (let i = 0; i < count; i += 1) {
    values.push(rng.next());
  }
  return values;
}

describe("ARCH-3, 00-overview §4 seeded PRNG", () => {
  test("the same seed yields the same stream", () => {
    for (const seed of SEEDS) {
      expect(take(createRng(seed), 32)).toEqual(take(createRng(seed), 32));
    }
  });

  test("seed 0 is a real seed, not a fallback", () => {
    expect(take(createRng(0), 8)).toEqual(take(createRng(0), 8));
    expect(take(createRng(0), 8)).not.toEqual(take(createRng(1), 8));
  });

  test("different seeds yield different streams", () => {
    const pairs = [
      [0, 1],
      [1, 2],
      [42, 4242],
    ] as const;
    for (const [left, right] of pairs) {
      expect(take(createRng(left), 8)).not.toEqual(take(createRng(right), 8));
    }
  });

  test("two instances do not share a global source", () => {
    const left = createRng(7);
    const right = createRng(7);
    for (let i = 0; i < 16; i += 1) {
      expect(left.next()).toBe(right.next());
    }
  });
});

describe("01 §1 random() is uniform in [0, 1)", () => {
  test("every draw lies in [0, 1)", () => {
    for (const seed of SEEDS) {
      const rng = createRng(seed);
      for (let i = 0; i < 500; i += 1) {
        const value = rng.next();
        expect(value).toBeGreaterThanOrEqual(0);
        expect(value).toBeLessThan(1);
      }
    }
  });

  test("draws spread evenly across ten buckets", () => {
    const rng = createRng(20261211);
    const draws = 10000;
    const buckets = new Array<number>(10).fill(0);
    for (let i = 0; i < draws; i += 1) {
      const index = Math.floor(rng.next() * 10);
      buckets[index] = (buckets[index] ?? 0) + 1;
    }
    for (const count of buckets) {
      expect(count).toBeGreaterThan(800);
      expect(count).toBeLessThan(1200);
    }
  });

  test("the running mean converges to 0.5", () => {
    const rng = createRng(20261211);
    const draws = 10000;
    let total = 0;
    for (let i = 0; i < draws; i += 1) {
      total += rng.next();
    }
    const mean = total / draws;
    expect(mean).toBeGreaterThan(0.48);
    expect(mean).toBeLessThan(0.52);
  });
});

describe("ARCH-3, ARCH-7 snapshot and restore", () => {
  test("a snapshot names its algorithm and carries numeric state", () => {
    const snapshot = createRng(1).snapshot();
    expect(typeof snapshot.algorithm).toBe("string");
    expect(snapshot.algorithm.length).toBeGreaterThan(0);
    expect(snapshot.state.length).toBeGreaterThan(0);
    for (const word of snapshot.state) {
      expect(Number.isFinite(word)).toBe(true);
    }
  });

  test("restoring continues the exact stream", () => {
    const original = createRng(99);
    take(original, 5);
    const restored = restoreRng(original.snapshot());
    expect(take(restored, 16)).toEqual(take(original, 16));
  });

  test("the state survives a JSON round trip", () => {
    const original = createRng(5);
    take(original, 3);
    const saved = JSON.parse(JSON.stringify(original.snapshot())) as RngState;
    expect(take(restoreRng(saved), 16)).toEqual(take(original, 16));
  });

  test("taking a snapshot does not advance the stream", () => {
    const withSnapshot = createRng(3);
    const control = createRng(3);
    take(withSnapshot, 4);
    take(control, 4);
    withSnapshot.snapshot();
    withSnapshot.snapshot();
    expect(take(withSnapshot, 12)).toEqual(take(control, 12));
  });

  test("an earlier snapshot is not mutated by later draws", () => {
    const rng = createRng(11);
    take(rng, 2);
    const snapshot = rng.snapshot();
    const before = [...snapshot.state];
    take(rng, 10);
    expect([...snapshot.state]).toEqual(before);
  });

  test("two restores of one snapshot stay in lockstep", () => {
    const snapshot = createRng(8).snapshot();
    const first = restoreRng(snapshot);
    const second = restoreRng(snapshot);
    expect(take(first, 16)).toEqual(take(second, 16));
  });

  test("equal positions produce equal snapshots", () => {
    const left = createRng(12);
    const right = createRng(12);
    take(left, 7);
    take(right, 7);
    expect(left.snapshot()).toEqual(right.snapshot());
  });
});
