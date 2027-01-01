import { notImplemented } from "../internal/not-implemented";
import type { GameState } from "../state";

/**
 * Quantum Computing (spec 03 §1). Stubs only; behavior lands in GREEN.
 */
export function quantumCompute(_state: GameState): void {
  notImplemented("quantumCompute");
}

export function qComp(_state: GameState): string {
  return notImplemented("qComp");
}
