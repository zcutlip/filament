import { notImplemented } from "../internal/not-implemented";
import type { Rng } from "../rng";
import type { GameState } from "../state";

/**
 * Strategic Modeling (spec 03 §3). Stubs only; behavior lands in GREEN.
 */
export function generateGrid(_state: GameState, _rng: Rng): void {
  notImplemented("generateGrid");
}

export function findBiggestPayoff(_state: GameState): number {
  return notImplemented("findBiggestPayoff");
}

export function newTourney(_state: GameState, _rng: Rng): void {
  notImplemented("newTourney");
}

export function runTourney(_state: GameState, _rng: Rng): void {
  notImplemented("runTourney");
}

export function pickStrats(_state: GameState, _roundNum: number): void {
  notImplemented("pickStrats");
}

export function calcPayoff(_state: GameState, _hm: number, _vm: number): void {
  notImplemented("calcPayoff");
}

export function pickWinner(_state: GameState): void {
  notImplemented("pickWinner");
}

export function calculatePlaceScore(_state: GameState): void {
  notImplemented("calculatePlaceScore");
}

export function calculateShowScore(_state: GameState): void {
  notImplemented("calculateShowScore");
}

export function declareWinner(_state: GameState): void {
  notImplemented("declareWinner");
}
