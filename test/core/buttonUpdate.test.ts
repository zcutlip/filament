/**
 * Coverage (RED gate, batch 02 core slice):
 * Spec: 01 §3.1 step 3 (buttonUpdate state effects), §4.2 (autoClipperFlag at
 * funds >= 5); 02 §6.6 (flag stays set), §6.8 (qFade -0.001/tick).
 * Stub failure: 7/7 tests fail at `not implemented: buttonUpdate`.
 * Blocked/untestable here: none.
 */
import { describe, expect, test } from "bun:test";
import { createInitialState } from "../../src/core/state";
import { buttonUpdate } from "../../src/core/systems/buttonUpdate";

describe("02 buttonUpdate tick effects (01 §3 step 3)", () => {
  test("sets autoClipperFlag once funds reach 5", () => {
    const state = createInitialState();
    state.funds = 5;

    buttonUpdate(state);

    expect(state.autoClipperFlag).toBe(1);
  });

  test("leaves autoClipperFlag unset below funds of 5", () => {
    const state = createInitialState();
    state.funds = 4.99;

    buttonUpdate(state);

    expect(state.autoClipperFlag).toBe(0);
  });

  test("autoClipperFlag stays set when funds drop", () => {
    const state = createInitialState();
    state.autoClipperFlag = 1;
    state.funds = 0;

    buttonUpdate(state);

    expect(state.autoClipperFlag).toBe(1);
  });

  test("zeroes investment and wire-buyer flags when the humans are gone", () => {
    const state = createInitialState();
    state.humanFlag = 0;
    state.investmentEngineFlag = 1;
    state.wireBuyerFlag = 1;

    buttonUpdate(state);

    expect(state.investmentEngineFlag).toBe(0);
    expect(state.wireBuyerFlag).toBe(0);
  });

  test("leaves investment and wire-buyer flags while humans remain", () => {
    const state = createInitialState();
    state.investmentEngineFlag = 1;
    state.wireBuyerFlag = 1;

    buttonUpdate(state);

    expect(state.investmentEngineFlag).toBe(1);
    expect(state.wireBuyerFlag).toBe(1);
  });

  test("decays qFade by 0.001", () => {
    const state = createInitialState();
    state.qFade = 1;

    buttonUpdate(state);

    expect(state.qFade).toBeCloseTo(0.999, 10);
  });

  test("decays qFade from a partial value", () => {
    const state = createInitialState();
    state.qFade = 0.5;

    buttonUpdate(state);

    expect(state.qFade).toBeCloseTo(0.499, 10);
  });
});
