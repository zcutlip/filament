/**
 * Persistable state of the injected PRNG (ARCH-3). The algorithm is recorded
 * with its state so a save from an older build can be checked against it.
 */
export interface RngState {
  readonly algorithm: string;
  readonly state: readonly number[];
}

/**
 * Uniform random source injected into the core (ARCH-1, ARCH-3). The core
 * must never use Math.random or another global source.
 */
export interface Rng {
  /** Returns a uniform real in [0, 1). */
  next(): number;
  /** Returns the current state for the save (ARCH-3, ARCH-7). */
  snapshot(): RngState;
}

const ALGORITHM = "mulberry32";

/**
 * One mulberry32 step: returns the new state and the uniform draw in [0, 1).
 */
function step(state: number): { readonly state: number; readonly value: number } {
  const nextState = (state + 0x6d2b79f5) | 0;
  let t = Math.imul(nextState ^ (nextState >>> 15), nextState | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return {
    state: nextState,
    value: ((t ^ (t >>> 14)) >>> 0) / 4294967296,
  };
}

function makeRng(initialState: number): Rng {
  let state = initialState >>> 0;
  return {
    next(): number {
      const result = step(state);
      state = result.state;
      return result.value;
    },
    snapshot(): RngState {
      return { algorithm: ALGORITHM, state: [state >>> 0] };
    },
  };
}

export function createRng(seed: number): Rng {
  return makeRng(seed);
}

export function restoreRng(saved: RngState): Rng {
  return makeRng(saved.state[0] as number);
}
