import { notImplemented } from "../internal/not-implemented";
import type { GameState } from "../state";

/**
 * Milestones (spec 01 §9). Stubs only; behavior lands in GREEN.
 *
 * The flag-6 → 7 transition reads `project35.flag` (HypnoDrones released),
 * which is 05-owned state and lands with the projects batch.
 */
export function milestoneCheck(_state: GameState): void {
  notImplemented("milestoneCheck");
}
