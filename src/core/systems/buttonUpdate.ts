import type { GameState } from "../state";

/**
 * Per-tick refresh state effects (spec 01 §3 step 3, owned by 02 §6):
 * `autoClipperFlag` set, `investmentEngineFlag`/`wireBuyerFlag` zeroing when
 * the humans are gone, `qFade` decay. The auto-tournament timer is 03-owned
 * and lands with that batch.
 */
export function buttonUpdate(state: GameState): void {
  if (state.funds >= 5) {
    state.autoClipperFlag = 1;
  }
  if (state.humanFlag === 0) {
    state.investmentEngineFlag = 0;
    state.wireBuyerFlag = 0;
  }
  state.qFade = state.qFade - 0.001;
}
