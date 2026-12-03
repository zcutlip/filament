/**
 * Coverage (RED gate, batch 02 core slice):
 * Spec: 01 §10 (stats display), §§1.1–1.3 (format helpers), §§4.1–7 (enable
 * rules and fields); 02 §2 (formats), §6.0 (paperclip header/tooltip), §6.5
 * (Business), §6.6 (Manufacturing), §6.8 (trust/operations/creativity),
 * §6.11 (phase visibility); ARCH-5, API-3.
 * Stub failure: 15/15 tests fail at `not implemented: getViewModel`.
 * Blocked/untestable here: none (G-001 revenue-tracker load path is 08-owned,
 * not exercised by this slice).
 */
import { describe, expect, test } from "bun:test";
import type { Game } from "../../src/core/game";
import type { Rng } from "../../src/core/rng";
import { createInitialState } from "../../src/core/state";
import { getViewModel } from "../../src/core/view";

function testGame(): Game {
  const rng: Rng = {
    next: () => 0,
    snapshot: () => ({ algorithm: "test", state: [] }),
  };
  return { state: createInitialState(), rng };
}

describe("02 view model (phase-1 panels)", () => {
  test("reports the state's tick", () => {
    const game = testGame();
    game.state.ticks = 42;

    expect(getViewModel(game).tick).toBe(42);
  });

  test("paperclip header shows the grouped ceil", () => {
    const game = testGame();
    game.state.clips = 1234567.8;

    const view = getViewModel(game);

    expect(view.clipsHeader).toBe("1,234,568");
    expect(view.clipsTooltip).toBe("1.2 million");
  });

  test("business panel shows funds, price and demand", () => {
    const game = testGame();

    const view = getViewModel(game);

    expect(view.businessVisible).toBe(true);
    expect(view.funds).toBe("$0.00");
    expect(view.unsoldInventory).toBe("0");
    expect(view.margin).toBe("0.25");
    expect(view.demand).toBe("50%");
    expect(view.marketingLevel).toBe(1);
    expect(view.adCost).toBe("$100.00");
  });

  test("revenue lines hide until revPerSecFlag", () => {
    const game = testGame();

    expect(getViewModel(game).revVisible).toBe(false);

    game.state.revPerSecFlag = 1;
    const view = getViewModel(game);

    expect(view.revVisible).toBe(true);
    expect(view.avgRev).toBe("$0.00");
    expect(view.avgClipsSold).toBe("0");
  });

  test("manufacturing panel shows wire, clippers and cost", () => {
    const game = testGame();

    const view = getViewModel(game);

    expect(view.manufacturingVisible).toBe(true);
    expect(view.clipRate).toBe("0");
    expect(view.wire).toBe("1,000");
    expect(view.wireUnit).toBe("inches");
    expect(view.wireCost).toBe("20");
    expect(view.clipmakerLevel).toBe(0);
    expect(view.clipperCost).toBe("$5.00");
    expect(view.megaClipperLevel).toBe(0);
    expect(view.megaClipperCost).toBe("$500.00");
    expect(view.wireBuyerStatus).toBe("ON");
  });

  test("wire unit is singular at exactly one inch", () => {
    const game = testGame();
    game.state.wire = 1;

    const view = getViewModel(game);

    expect(view.wire).toBe("1");
    expect(view.wireUnit).toBe("inch");
  });

  test("clipper lines hide until their flags", () => {
    const game = testGame();

    expect(getViewModel(game).autoClipperVisible).toBe(false);
    expect(getViewModel(game).megaClipperVisible).toBe(false);
    expect(getViewModel(game).wireBuyerVisible).toBe(false);

    game.state.autoClipperFlag = 1;
    game.state.megaClipperFlag = 1;
    game.state.wireBuyerFlag = 1;
    const view = getViewModel(game);

    expect(view.autoClipperVisible).toBe(true);
    expect(view.megaClipperVisible).toBe(true);
    expect(view.wireBuyerVisible).toBe(true);
  });

  test("trust, operations and creativity lines", () => {
    const game = testGame();

    const view = getViewModel(game);

    expect(view.trustVisible).toBe(true);
    expect(view.trust).toBe("2");
    expect(view.nextTrust).toBe("3,000");
    expect(view.operations).toBe("0");
    expect(view.maxOperations).toBe("1,000");
    expect(view.creativityVisible).toBe(false);
    expect(view.creativity).toBe("0");
  });

  test("creativity line shows when enabled", () => {
    const game = testGame();
    game.state.creativityOn = true;

    expect(getViewModel(game).creativityVisible).toBe(true);
  });

  test("phase-2 hides the phase-1 panels", () => {
    const game = testGame();
    game.state.humanFlag = 0;

    const view = getViewModel(game);

    expect(view.businessVisible).toBe(false);
    expect(view.manufacturingVisible).toBe(false);
    expect(view.trustVisible).toBe(false);
  });

  test("initial enable rules", () => {
    const game = testGame();

    expect(getViewModel(game).enables).toEqual({
      makePaperclip: true,
      wire: false,
      autoClipper: false,
      megaClipper: false,
      lowerPrice: true,
      raisePrice: true,
      marketing: false,
      processors: false,
      memory: false,
      wireBuyer: true,
    });
  });

  test("enable rules follow funds and capacity", () => {
    const game = testGame();
    game.state.funds = 1000;
    game.state.trust = 5;

    const enables = getViewModel(game).enables;

    expect(enables.wire).toBe(true);
    expect(enables.autoClipper).toBe(true);
    expect(enables.megaClipper).toBe(true);
    expect(enables.marketing).toBe(true);
    expect(enables.processors).toBe(true);
    expect(enables.memory).toBe(true);
  });

  test("paperclip button disables without wire", () => {
    const game = testGame();
    game.state.wire = 0;

    expect(getViewModel(game).enables.makePaperclip).toBe(false);
  });

  test("lower-price button disables at one cent", () => {
    const game = testGame();
    game.state.margin = 0.01;

    expect(getViewModel(game).enables.lowerPrice).toBe(false);
  });

  test("wire-buyer status reads OFF when toggled", () => {
    const game = testGame();
    game.state.wireBuyerStatus = 0;

    expect(getViewModel(game).wireBuyerStatus).toBe("OFF");
  });
});
