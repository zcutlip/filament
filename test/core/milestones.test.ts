import { describe, expect, test } from "bun:test";
import { createInitialState } from "../../src/core/state";
import { milestoneCheck } from "../../src/core/systems/milestones";

describe("01 §9 milestones", () => {
  test("flag 0 advances at funds of 5", () => {
    const state = createInitialState();
    state.funds = 5;

    milestoneCheck(state);

    expect(state.milestoneFlag).toBe(1);
  });

  test("flag 0 holds below funds of 5", () => {
    const state = createInitialState();
    state.funds = 4.99;

    milestoneCheck(state);

    expect(state.milestoneFlag).toBe(0);
  });

  test("flag 1 advances at 500 clips", () => {
    const state = createInitialState();
    state.milestoneFlag = 1;
    state.clips = 500;

    milestoneCheck(state);

    expect(state.milestoneFlag).toBe(2);
  });

  test("clip counts use ceil, so 499.1 counts as 500", () => {
    const state = createInitialState();
    state.milestoneFlag = 1;
    state.clips = 499.1;

    milestoneCheck(state);

    expect(state.milestoneFlag).toBe(2);
  });

  test("flag 1 holds at 499 clips", () => {
    const state = createInitialState();
    state.milestoneFlag = 1;
    state.clips = 499;

    milestoneCheck(state);

    expect(state.milestoneFlag).toBe(1);
  });

  test("consecutive milestones fire in one call", () => {
    const state = createInitialState();
    state.milestoneFlag = 1;
    state.clips = 1500;

    milestoneCheck(state);

    expect(state.milestoneFlag).toBe(3);
  });

  test("a fresh game cascades from flag 0 to flag 3", () => {
    const state = createInitialState();
    state.funds = 10;
    state.clips = 1500;

    milestoneCheck(state);

    expect(state.milestoneFlag).toBe(3);
  });

  test("anti-softlock unlocks computation when broke and wireless", () => {
    const state = createInitialState();
    state.unsoldClips = 0;
    state.funds = 19.99;
    state.wireCost = 20;
    state.wire = 0;

    milestoneCheck(state);

    expect(state.compFlag).toBe(1);
    expect(state.projectsFlag).toBe(1);
  });

  test("anti-softlock holds while wire remains", () => {
    const state = createInitialState();
    state.unsoldClips = 0;
    state.funds = 0;
    state.wireCost = 20;
    state.wire = 1;

    milestoneCheck(state);

    expect(state.compFlag).toBe(0);
    expect(state.projectsFlag).toBe(0);
  });

  test("anti-softlock holds while funds cover wire", () => {
    const state = createInitialState();
    state.unsoldClips = 0;
    state.funds = 20;
    state.wireCost = 20;
    state.wire = 0;

    milestoneCheck(state);

    expect(state.compFlag).toBe(0);
  });

  test("2000 clips unlock computation", () => {
    const state = createInitialState();
    state.clips = 2000;

    milestoneCheck(state);

    expect(state.compFlag).toBe(1);
    expect(state.projectsFlag).toBe(1);
  });

  test("computation rows are skipped once unlocked", () => {
    const state = createInitialState();
    state.compFlag = 1;
    state.projectsFlag = 1;
    state.unsoldClips = 0;
    state.funds = 0;
    state.wireCost = 20;
    state.wire = 0;
    state.clips = 5000;

    milestoneCheck(state);

    expect(state.compFlag).toBe(1);
    expect(state.projectsFlag).toBe(1);
  });

  test("computation unlock rides along the clip cascade", () => {
    const state = createInitialState();
    state.milestoneFlag = 1;
    state.clips = 2500;

    milestoneCheck(state);

    expect(state.milestoneFlag).toBe(3);
    expect(state.compFlag).toBe(1);
  });

  test("flag 3 advances at 10000 clips", () => {
    const state = createInitialState();
    state.milestoneFlag = 3;
    state.compFlag = 1;
    state.clips = 10000;

    milestoneCheck(state);

    expect(state.milestoneFlag).toBe(4);
  });

  test("flags 4 and 5 advance at 100000 and 1000000 clips", () => {
    const state = createInitialState();
    state.milestoneFlag = 4;
    state.compFlag = 1;
    state.clips = 1000000;

    milestoneCheck(state);

    expect(state.milestoneFlag).toBe(6);
  });

  test("flag 6 holds without HypnoDrones (05-owned, deferred)", () => {
    const state = createInitialState();
    state.milestoneFlag = 6;
    state.compFlag = 1;
    state.clips = 1e12;

    milestoneCheck(state);

    expect(state.milestoneFlag).toBe(6);
  });

  test("flags 7 through 12 advance at each power of 1000", () => {
    const cases = [
      [7, 1e12, 8],
      [8, 1e15, 9],
      [9, 1e18, 10],
      [10, 1e21, 11],
      [11, 1e24, 12],
      [12, 1e27, 13],
    ] as const;

    for (const [flag, clips, next] of cases) {
      const state = createInitialState();
      state.milestoneFlag = flag;
      state.compFlag = 1;
      state.clips = clips;

      milestoneCheck(state);

      expect(state.milestoneFlag).toBe(next);
    }
  });

  test("flag 13 needs spaceflight", () => {
    const state = createInitialState();
    state.milestoneFlag = 13;
    state.compFlag = 1;
    state.spaceFlag = 1;

    milestoneCheck(state);

    expect(state.milestoneFlag).toBe(14);
  });

  test("flag 13 holds without spaceflight", () => {
    const state = createInitialState();
    state.milestoneFlag = 13;
    state.compFlag = 1;
    state.spaceFlag = 0;
    state.clips = 1e30;

    milestoneCheck(state);

    expect(state.milestoneFlag).toBe(13);
  });

  test("flag 14 wins when all matter is clips", () => {
    const state = createInitialState();
    state.milestoneFlag = 14;
    state.clips = state.totalMatter;

    milestoneCheck(state);

    expect(state.milestoneFlag).toBe(15);
  });

  test("flag 14 wins when matter is discovered and exhausted", () => {
    const state = createInitialState();
    state.milestoneFlag = 14;
    state.clips = 0;
    state.foundMatter = state.totalMatter;
    state.availableMatter = 0;
    state.wire = 0;

    milestoneCheck(state);

    expect(state.milestoneFlag).toBe(15);
  });

  test("flag 14 holds while matter remains", () => {
    const state = createInitialState();
    state.milestoneFlag = 14;
    state.clips = 0;
    state.foundMatter = state.totalMatter;
    state.availableMatter = 1;
    state.wire = 0;

    milestoneCheck(state);

    expect(state.milestoneFlag).toBe(14);
  });

  test("flags 15 and above are 04-owned and untouched", () => {
    const state = createInitialState();
    state.milestoneFlag = 15;
    state.clips = 1e30;

    milestoneCheck(state);

    expect(state.milestoneFlag).toBe(15);
  });
});
