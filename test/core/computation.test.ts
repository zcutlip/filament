import { describe, expect, test } from "bun:test";
import { createInitialState } from "../../src/core/state";
import {
  addMem,
  addProc,
  calculateCreativity,
  calculateOperations,
  calculateTrust,
} from "../../src/core/systems/computation";

describe("01 §7.1 trust", () => {
  test("does nothing below the threshold", () => {
    const state = createInitialState();
    state.clips = 2999;
    state.nextTrust = 3000;

    calculateTrust(state);

    expect(state.trust).toBe(2);
    expect(state.nextTrust).toBe(3000);
    expect(state.fib1).toBe(2);
    expect(state.fib2).toBe(3);
  });

  test("triggers at exactly the threshold", () => {
    const state = createInitialState();
    state.clips = 3000;
    state.nextTrust = 3000;

    calculateTrust(state);

    expect(state.trust).toBe(3);
    expect(state.nextTrust).toBe(5000);
    expect(state.fib1).toBe(3);
    expect(state.fib2).toBe(5);
  });

  test("uses clips > nextTrust - 1 for fractional clips", () => {
    const state = createInitialState();
    state.clips = 2999.5;
    state.nextTrust = 3000;

    calculateTrust(state);

    expect(state.trust).toBe(3);
    expect(state.nextTrust).toBe(5000);
  });

  test("advances the Fibonacci threshold chain", () => {
    const state = createInitialState();
    state.clips = 5000;
    state.nextTrust = 5000;
    state.fib1 = 3;
    state.fib2 = 5;

    calculateTrust(state);

    expect(state.trust).toBe(3);
    expect(state.nextTrust).toBe(8000);
    expect(state.fib1).toBe(5);
    expect(state.fib2).toBe(8);
  });

  test("grants at most one trust per call", () => {
    const state = createInitialState();
    state.clips = 1e12;
    state.nextTrust = 3000;

    calculateTrust(state);

    expect(state.trust).toBe(3);
    expect(state.nextTrust).toBe(5000);
  });

  test("leaves clips unchanged", () => {
    const state = createInitialState();
    state.clips = 3000;

    calculateTrust(state);

    expect(state.clips).toBe(3000);
  });
});

describe("01 §7.2 processors and memory", () => {
  test("addProc uses trust capacity and recomputes creativitySpeed", () => {
    const state = createInitialState();
    state.trust = 5;

    addProc(state);

    expect(state.processors).toBe(2);
    expect(state.creativitySpeed).toBeCloseTo(1.645, 2);
    expect(state.swarmGifts).toBe(0);
  });

  test("addMem uses trust capacity without touching creativitySpeed", () => {
    const state = createInitialState();
    state.trust = 5;

    addMem(state);

    expect(state.memory).toBe(2);
    expect(state.creativitySpeed).toBe(1);
    expect(state.swarmGifts).toBe(0);
  });

  test("does nothing without capacity or gifts", () => {
    const state = createInitialState();
    state.trust = 2;

    addProc(state);
    addMem(state);

    expect(state.processors).toBe(1);
    expect(state.memory).toBe(1);
    expect(state.creativitySpeed).toBe(1);
    expect(state.swarmGifts).toBe(0);
  });

  test("phase 1 spends no gifts when capacity covers the add", () => {
    const state = createInitialState();
    state.trust = 5;
    state.swarmGifts = 3;

    addProc(state);
    expect(state.processors).toBe(2);
    expect(state.swarmGifts).toBe(3);

    addMem(state);
    expect(state.memory).toBe(2);
    expect(state.swarmGifts).toBe(3);
  });

  test("phase 1 uses gifts without decrementing them", () => {
    const state = createInitialState();
    state.trust = 2;
    state.swarmGifts = 3;

    addProc(state);
    expect(state.processors).toBe(2);
    expect(state.swarmGifts).toBe(3);

    addMem(state);
    expect(state.memory).toBe(2);
    expect(state.swarmGifts).toBe(3);
  });

  test("01-D9: phase 2+ uses trust capacity before gifts", () => {
    const state = createInitialState();
    state.trust = 5;
    state.swarmGifts = 3;
    state.humanFlag = 0;

    addProc(state);
    expect(state.processors).toBe(2);
    expect(state.swarmGifts).toBe(3);

    addMem(state);
    expect(state.memory).toBe(2);
    expect(state.swarmGifts).toBe(3);
  });

  test("01-D9: phase 2+ spends a gift only without capacity", () => {
    const state = createInitialState();
    state.trust = 2;
    state.swarmGifts = 3;
    state.humanFlag = 0;

    addProc(state);
    expect(state.processors).toBe(2);
    expect(state.swarmGifts).toBe(2);

    addMem(state);
    expect(state.memory).toBe(2);
    expect(state.swarmGifts).toBe(1);
  });

  test("01-D9: phase 2+ without capacity or gifts does nothing", () => {
    const state = createInitialState();
    state.trust = 2;
    state.swarmGifts = 0;
    state.humanFlag = 0;

    addProc(state);
    addMem(state);

    expect(state.processors).toBe(1);
    expect(state.memory).toBe(1);
    expect(state.swarmGifts).toBe(0);
  });

  test("01-D9: gifts never go negative", () => {
    const state = createInitialState();
    state.trust = 2;
    state.swarmGifts = 1;
    state.humanFlag = 0;

    addProc(state);
    addMem(state);
    addProc(state);

    expect(state.swarmGifts).toBe(0);
    expect(state.processors).toBe(2);
    expect(state.memory).toBe(1);
  });
});

describe("01 §7.3 operations", () => {
  test("regenerates after computing, so operations lags standardOps", () => {
    const state = createInitialState();
    state.processors = 1;
    state.memory = 1;

    calculateOperations(state);

    expect(state.operations).toBe(0);
    expect(state.standardOps).toBeCloseTo(0.1, 10);
  });

  test("accumulates regeneration across ticks", () => {
    const state = createInitialState();
    state.processors = 1;
    state.memory = 1;

    calculateOperations(state);
    calculateOperations(state);

    expect(state.operations).toBe(0);
    expect(state.standardOps).toBeCloseTo(0.2, 10);
  });

  test("caps standardOps at memory * 1000", () => {
    const state = createInitialState();
    state.processors = 1;
    state.memory = 1;
    state.standardOps = 999.95;

    calculateOperations(state);

    expect(state.operations).toBe(999);
    expect(state.standardOps).toBe(1000);
  });

  test("does not regenerate at the cap", () => {
    const state = createInitialState();
    state.processors = 1;
    state.memory = 1;
    state.standardOps = 1000;

    calculateOperations(state);

    expect(state.operations).toBe(1000);
    expect(state.standardOps).toBe(1000);
  });

  test("merges tempOps into standardOps under the cap", () => {
    const state = createInitialState();
    state.processors = 1;
    state.memory = 1;
    state.standardOps = 100;
    state.tempOps = 100;

    calculateOperations(state);

    expect(state.tempOps).toBe(0);
    expect(state.standardOps).toBeCloseTo(200.1, 10);
    expect(state.operations).toBe(200);
  });

  test("operations can exceed the cap while tempOps is non-zero", () => {
    const state = createInitialState();
    state.processors = 1;
    state.memory = 1;
    state.standardOps = 500;
    state.tempOps = 900;

    calculateOperations(state);

    expect(state.tempOps).toBe(900);
    expect(state.operations).toBe(1400);
    expect(state.standardOps).toBe(500);
  });

  test("tempOps decays by opFade once the fade delay passes", () => {
    const state = createInitialState();
    state.memory = 100;
    state.standardOps = 0;
    state.tempOps = 10;
    state.opFade = 1;
    state.opFadeTimer = 0;
    state.opFadeDelay = 800;

    calculateOperations(state);

    expect(state.opFadeTimer).toBe(1);
    expect(state.tempOps).toBe(9);
  });

  test("opFade grows past the delay", () => {
    const state = createInitialState();
    state.memory = 100;
    state.tempOps = 10;
    state.opFade = 0;
    state.opFadeTimer = 800;
    state.opFadeDelay = 800;

    calculateOperations(state);

    expect(state.opFadeTimer).toBe(801);
    expect(state.opFade).toBeCloseTo(0.046765, 5);
  });

  test("opFadeTimer stays put while tempOps is zero", () => {
    const state = createInitialState();
    state.tempOps = 0;
    state.opFadeTimer = 5;

    calculateOperations(state);

    expect(state.opFadeTimer).toBe(5);
    expect(state.opFade).toBe(0);
  });
});

describe("01 §7.4 creativity", () => {
  test("counts up without yielding below the threshold", () => {
    const state = createInitialState();
    state.creativitySpeed = 1;
    state.prestigeS = 0;

    calculateCreativity(state);

    expect(state.creativityCounter).toBe(1);
    expect(state.creativity).toBe(0);
  });

  test("yields one creativity at low speed", () => {
    const state = createInitialState();
    state.creativitySpeed = 1;
    state.prestigeS = 0;
    state.creativityCounter = 399;

    calculateCreativity(state);

    expect(state.creativity).toBe(1);
    expect(state.creativityCounter).toBe(0);
  });

  test("prestige speeds up the threshold", () => {
    const state = createInitialState();
    state.creativitySpeed = 1;
    state.prestigeS = 10;
    state.creativityCounter = 199;

    calculateCreativity(state);

    expect(state.creativity).toBe(1);
    expect(state.creativityCounter).toBe(0);
  });

  test("yields fractional creativity above speed 400", () => {
    const state = createInitialState();
    state.creativitySpeed = 800;
    state.prestigeS = 0;

    calculateCreativity(state);

    expect(state.creativity).toBeCloseTo(2, 10);
    expect(state.creativityCounter).toBe(0);
  });

  test("accumulates fractional creativity across ticks", () => {
    const state = createInitialState();
    state.creativitySpeed = 800;
    state.prestigeS = 0;

    calculateCreativity(state);
    calculateCreativity(state);

    expect(state.creativity).toBeCloseTo(4, 10);
  });

  test("01-D10: takes no per-call parameter", () => {
    expect(calculateCreativity.length).toBe(1);
  });
});
