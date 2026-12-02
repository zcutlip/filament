import { notImplemented } from "../internal/not-implemented";
import type { GameState } from "../state";

/**
 * Per-tick refresh state effects (spec 01 §3 step 3, owned by 02 §6):
 * `autoClipperFlag` set, `investmentEngineFlag`/`wireBuyerFlag` zeroing when
 * the humans are gone, `qFade` decay. The auto-tournament timer is 03-owned
 * and lands with that batch. Stubs only; behavior lands in GREEN.
 */
export function buttonUpdate(_state: GameState): void {
  notImplemented("buttonUpdate");
}
