import type { GameState } from "../state";

/**
 * Milestones (spec 01 §9). Checks run in order within one call, so several
 * consecutive milestones can fire in the same call.
 *
 * Display messages are dropped per the view-layer precedent (the core has no
 * display); the flag transitions are the tested observable. The flag-6 → 7
 * transition reads 05-owned `project35.flag` and lands with the projects
 * batch.
 */
export function milestoneCheck(state: GameState): void {
  const clips = Math.ceil(state.clips);

  if (state.milestoneFlag === 0 && state.funds >= 5) {
    state.milestoneFlag = 1;
  }
  if (state.milestoneFlag === 1 && clips >= 500) {
    state.milestoneFlag = 2;
  }
  if (state.milestoneFlag === 2 && clips >= 1000) {
    state.milestoneFlag = 3;
  }
  if (
    state.compFlag === 0 &&
    state.unsoldClips < 1 &&
    state.funds < state.wireCost &&
    state.wire < 1
  ) {
    state.compFlag = 1;
    state.projectsFlag = 1;
  }
  if (state.compFlag === 0 && clips >= 2000) {
    state.compFlag = 1;
    state.projectsFlag = 1;
  }
  if (state.milestoneFlag === 3 && clips >= 10000) {
    state.milestoneFlag = 4;
  }
  if (state.milestoneFlag === 4 && clips >= 100000) {
    state.milestoneFlag = 5;
  }
  if (state.milestoneFlag === 5 && clips >= 1000000) {
    state.milestoneFlag = 6;
  }
  // Flag 6 → 7 needs project35.flag (HypnoDrones released, 05-owned).
  if (state.milestoneFlag === 7 && clips >= 1e12) {
    state.milestoneFlag = 8;
  }
  if (state.milestoneFlag === 8 && clips >= 1e15) {
    state.milestoneFlag = 9;
  }
  if (state.milestoneFlag === 9 && clips >= 1e18) {
    state.milestoneFlag = 10;
  }
  if (state.milestoneFlag === 10 && clips >= 1e21) {
    state.milestoneFlag = 11;
  }
  if (state.milestoneFlag === 11 && clips >= 1e24) {
    state.milestoneFlag = 12;
  }
  if (state.milestoneFlag === 12 && clips >= 1e27) {
    state.milestoneFlag = 13;
  }
  if (state.milestoneFlag === 13 && state.spaceFlag === 1) {
    state.milestoneFlag = 14;
  }
  if (state.milestoneFlag === 14 && state.clips >= state.totalMatter) {
    state.milestoneFlag = 15;
  }
  if (
    state.milestoneFlag === 14 &&
    state.foundMatter >= state.totalMatter &&
    state.availableMatter < 1 &&
    state.wire < 1
  ) {
    state.milestoneFlag = 15;
  }
}
