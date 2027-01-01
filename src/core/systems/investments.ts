import { notImplemented } from "../internal/not-implemented";
import type { Rng } from "../rng";
import type { GameState } from "../state";

/**
 * Investment Engine (spec 03 §2). Stubs only; behavior lands in GREEN.
 */
export function deposit(_state: GameState): void {
  notImplemented("deposit");
}

export function withdraw(_state: GameState): void {
  notImplemented("withdraw");
}

export function upgradeInvestment(_state: GameState): void {
  notImplemented("upgradeInvestment");
}

export function updateValuation(_state: GameState): void {
  notImplemented("updateValuation");
}

export function stockShop(_state: GameState, _rng: Rng): void {
  notImplemented("stockShop");
}

export function generateSymbol(_rng: Rng): string {
  return notImplemented("generateSymbol");
}

export function createStock(_state: GameState, _dollars: number, _rng: Rng): void {
  notImplemented("createStock");
}

export function sellStock(_state: GameState): void {
  notImplemented("sellStock");
}

export function updateStocks(_state: GameState, _rng: Rng): void {
  notImplemented("updateStocks");
}
