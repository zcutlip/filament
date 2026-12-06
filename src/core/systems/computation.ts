import type { GameState } from "../state";

/**
 * Trust, processors, memory, operations, creativity (spec 01 §7).
 */
export function calculateTrust(state: GameState): void {
  if (state.clips > state.nextTrust - 1) {
    state.trust += 1;
    const fibNext = state.fib1 + state.fib2;
    state.nextTrust = fibNext * 1000;
    state.fib1 = state.fib2;
    state.fib2 = fibNext;
  }
}

/**
 * Shared affordability rule for the Processors and Memory buttons (01 §7.2,
 * 02 §6.8, 01-D9). Used by the actions themselves and by the view's enable
 * flags so the two never drift.
 */
export function canAffordAdd(state: GameState): boolean {
  return hasTrustCapacity(state) || state.swarmGifts > 0;
}

function hasTrustCapacity(state: GameState): boolean {
  return state.trust > state.processors + state.memory;
}

function usesGift(state: GameState): boolean {
  return state.humanFlag === 0 && !hasTrustCapacity(state);
}

export function addProc(state: GameState): void {
  if (!canAffordAdd(state)) {
    return;
  }
  const useGift = usesGift(state);
  state.processors += 1;
  state.creativitySpeed =
    Math.log10(state.processors) * state.processors ** 1.1 + state.processors - 1;
  if (useGift) {
    state.swarmGifts -= 1;
  }
}

export function addMem(state: GameState): void {
  if (!canAffordAdd(state)) {
    return;
  }
  const useGift = usesGift(state);
  state.memory += 1;
  if (useGift) {
    state.swarmGifts -= 1;
  }
}

export function calculateOperations(state: GameState): void {
  if (state.tempOps > 0) {
    state.opFadeTimer += 1;
  }
  if (state.opFadeTimer > state.opFadeDelay && state.tempOps > 0) {
    state.opFade = state.opFade + 3 ** 3.5 / 1000;
  }
  if (state.tempOps > 0) {
    state.tempOps = Math.round(state.tempOps - state.opFade);
  } else {
    state.tempOps = 0;
  }
  if (state.tempOps + state.standardOps < state.memory * 1000) {
    state.standardOps = state.standardOps + state.tempOps;
    state.tempOps = 0;
  }
  state.operations = Math.floor(state.standardOps + Math.floor(state.tempOps));
  if (state.operations < state.memory * 1000) {
    let opCycle = state.processors / 10;
    const opBuf = state.memory * 1000 - state.operations;
    if (opCycle > opBuf) {
      opCycle = opBuf;
    }
    state.standardOps = state.standardOps + opCycle;
  }
  if (state.standardOps > state.memory * 1000) {
    state.standardOps = state.memory * 1000;
  }
}

export function calculateCreativity(state: GameState): void {
  state.creativityCounter += 1;
  const creativityThreshold = 400;
  const ss = state.creativitySpeed + state.creativitySpeed * (state.prestigeS / 10);
  const creativityCheck = creativityThreshold / ss;
  if (state.creativityCounter >= creativityCheck) {
    if (creativityCheck >= 1) {
      state.creativity += 1;
    } else {
      state.creativity += ss / creativityThreshold;
    }
    state.creativityCounter = 0;
  }
}
