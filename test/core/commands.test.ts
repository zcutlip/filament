/**
 * Coverage (RED gate, batch 02 core slice):
 * Spec: 01 §§4.1–4.3 (clip production, Auto/MegaClippers), §§5.2–5.3 (wire
 * purchase, WireBuyer), §§6.4–6.5 (price controls, marketing), §7.2
 * (processors/memory); 02 §§6.5–6.6 (phase-1 button enable rules); ARCH-4,
 * 00 §4 item 3 (command envelope).
 * Stub failure: 19/19 tests fail at `not implemented: executeCommand`.
 * Blocked/untestable here: none.
 */
import { describe, expect, test } from "bun:test";
import type { Game } from "../../src/core/game";
import type { Rng } from "../../src/core/rng";
import { executeCommand } from "../../src/core/commands";
import { createInitialState } from "../../src/core/state";

function testGame(): Game {
  const rng: Rng = {
    next: () => 0,
    snapshot: () => ({ algorithm: "test", state: [] }),
  };
  return { state: createInitialState(), rng };
}

describe("02 commands", () => {
  test("clipClick is accepted with wire on hand", () => {
    const game = testGame();

    const result = executeCommand(game, { type: "clipClick" });

    expect(result).toEqual({ status: "accepted" });
    expect(game.state.clips).toBe(1);
    expect(game.state.unsoldClips).toBe(1);
    expect(game.state.wire).toBe(999);
  });

  test("clipClick is rejected without wire", () => {
    const game = testGame();
    game.state.wire = 0;

    const result = executeCommand(game, { type: "clipClick" });

    expect(result.status).toBe("rejected");
    expect(game.state.clips).toBe(0);
    expect(game.state.wire).toBe(0);
  });

  test("makeClipper is accepted with sufficient funds", () => {
    const game = testGame();
    game.state.funds = 10;

    const result = executeCommand(game, { type: "makeClipper" });

    expect(result).toEqual({ status: "accepted" });
    expect(game.state.clipmakerLevel).toBe(1);
    expect(game.state.funds).toBe(5);
    expect(game.state.clipperCost).toBeCloseTo(6.1, 10);
  });

  test("makeClipper is rejected without touching state on short funds", () => {
    const game = testGame();
    game.state.funds = 4;

    const result = executeCommand(game, { type: "makeClipper" });

    expect(result.status).toBe("rejected");
    expect(game.state.clipmakerLevel).toBe(0);
    expect(game.state.funds).toBe(4);
    expect(game.state.clipperCost).toBe(5);
  });

  test("makeMegaClipper is accepted with sufficient funds", () => {
    const game = testGame();
    game.state.funds = 500;

    const result = executeCommand(game, { type: "makeMegaClipper" });

    expect(result).toEqual({ status: "accepted" });
    expect(game.state.megaClipperLevel).toBe(1);
    expect(game.state.funds).toBe(0);
    expect(game.state.megaClipperCost).toBeCloseTo(1070, 10);
  });

  test("makeMegaClipper is rejected without touching state on short funds", () => {
    const game = testGame();
    game.state.funds = 499;

    const result = executeCommand(game, { type: "makeMegaClipper" });

    expect(result.status).toBe("rejected");
    expect(game.state.megaClipperLevel).toBe(0);
    expect(game.state.funds).toBe(499);
    expect(game.state.megaClipperCost).toBe(500);
  });

  test("buyWire is accepted with sufficient funds", () => {
    const game = testGame();
    game.state.funds = 20;

    const result = executeCommand(game, { type: "buyWire" });

    expect(result).toEqual({ status: "accepted" });
    expect(game.state.wire).toBe(2000);
    expect(game.state.funds).toBe(0);
    expect(game.state.wirePurchase).toBe(1);
  });

  test("buyWire is rejected on short funds", () => {
    const game = testGame();
    game.state.funds = 19.99;

    const result = executeCommand(game, { type: "buyWire" });

    expect(result.status).toBe("rejected");
    expect(game.state.wire).toBe(1000);
    expect(game.state.funds).toBe(19.99);
    expect(game.state.wirePurchase).toBe(0);
  });

  test("buyAds is accepted with sufficient funds", () => {
    const game = testGame();
    game.state.funds = 100;

    const result = executeCommand(game, { type: "buyAds" });

    expect(result).toEqual({ status: "accepted" });
    expect(game.state.marketingLvl).toBe(2);
    expect(game.state.funds).toBe(0);
    expect(game.state.adCost).toBe(200);
  });

  test("buyAds is rejected on short funds", () => {
    const game = testGame();
    game.state.funds = 99;

    const result = executeCommand(game, { type: "buyAds" });

    expect(result.status).toBe("rejected");
    expect(game.state.marketingLvl).toBe(1);
    expect(game.state.funds).toBe(99);
    expect(game.state.adCost).toBe(100);
  });

  test("raisePrice is always accepted", () => {
    const game = testGame();

    const result = executeCommand(game, { type: "raisePrice" });

    expect(result).toEqual({ status: "accepted" });
    expect(game.state.margin).toBeCloseTo(0.26, 10);
  });

  test("lowerPrice is accepted above one cent", () => {
    const game = testGame();

    const result = executeCommand(game, { type: "lowerPrice" });

    expect(result).toEqual({ status: "accepted" });
    expect(game.state.margin).toBeCloseTo(0.24, 10);
  });

  test("lowerPrice is rejected at one cent", () => {
    const game = testGame();
    game.state.margin = 0.01;

    const result = executeCommand(game, { type: "lowerPrice" });

    expect(result.status).toBe("rejected");
    expect(game.state.margin).toBeCloseTo(0.01, 10);
  });

  test("addProc is accepted on trust capacity", () => {
    const game = testGame();
    game.state.trust = 5;

    const result = executeCommand(game, { type: "addProc" });

    expect(result).toEqual({ status: "accepted" });
    expect(game.state.processors).toBe(2);
  });

  test("addProc is rejected without capacity or gifts", () => {
    const game = testGame();

    const result = executeCommand(game, { type: "addProc" });

    expect(result.status).toBe("rejected");
    expect(game.state.processors).toBe(1);
    expect(game.state.swarmGifts).toBe(0);
  });

  test("addMem is accepted on trust capacity", () => {
    const game = testGame();
    game.state.trust = 5;

    const result = executeCommand(game, { type: "addMem" });

    expect(result).toEqual({ status: "accepted" });
    expect(game.state.memory).toBe(2);
  });

  test("addMem is rejected without capacity or gifts", () => {
    const game = testGame();

    const result = executeCommand(game, { type: "addMem" });

    expect(result.status).toBe("rejected");
    expect(game.state.memory).toBe(1);
    expect(game.state.swarmGifts).toBe(0);
  });

  test("toggleWireBuyer flips ON to OFF", () => {
    const game = testGame();

    const result = executeCommand(game, { type: "toggleWireBuyer" });

    expect(result).toEqual({ status: "accepted" });
    expect(game.state.wireBuyerStatus).toBe(0);
  });

  test("toggleWireBuyer flips OFF to ON", () => {
    const game = testGame();
    game.state.wireBuyerStatus = 0;

    const result = executeCommand(game, { type: "toggleWireBuyer" });

    expect(result).toEqual({ status: "accepted" });
    expect(game.state.wireBuyerStatus).toBe(1);
  });
});
