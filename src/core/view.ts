import type { Game } from "./game";
import { notImplemented } from "./internal/not-implemented";

/**
 * Renderer- and input-neutral view of the game (ARCH-5): phase-1 panels,
 * fields, visibility and enable rules for the systems built so far
 * (spec 01 §10, 02 §6.5–6.6 plus the 02 §6.8 trust/operations/creativity
 * lines). Later-section panels land with their owning batches.
 */
export interface ViewModel {
  /** Tick the view was produced at (API-3). */
  readonly tick: number;
  /** Paperclip header (02 §6.0). */
  readonly clipsHeader: string;
  readonly clipsTooltip: string;
  /** Business panel, phase 1 (02 §6.5). */
  readonly businessVisible: boolean;
  readonly funds: string;
  readonly revVisible: boolean;
  readonly avgRev: string;
  readonly avgClipsSold: string;
  readonly unsoldInventory: string;
  readonly margin: string;
  readonly demand: string;
  readonly marketingLevel: number;
  readonly adCost: string;
  /** Manufacturing panel, phase 1 (02 §6.6). */
  readonly manufacturingVisible: boolean;
  readonly clipRate: string;
  readonly wireBuyerVisible: boolean;
  readonly wireBuyerStatus: string;
  readonly wire: string;
  readonly wireUnit: string;
  readonly wireCost: string;
  readonly autoClipperVisible: boolean;
  readonly clipmakerLevel: number;
  readonly clipperCost: string;
  readonly megaClipperVisible: boolean;
  readonly megaClipperLevel: number;
  readonly megaClipperCost: string;
  /** Trust, operations and creativity lines (02 §6.8). */
  readonly trustVisible: boolean;
  readonly trust: string;
  readonly nextTrust: string;
  readonly operations: string;
  readonly maxOperations: string;
  readonly creativityVisible: boolean;
  readonly creativity: string;
  /** Button enable rules, evaluated every tick (02 §6). */
  readonly enables: {
    readonly makePaperclip: boolean;
    readonly wire: boolean;
    readonly autoClipper: boolean;
    readonly megaClipper: boolean;
    readonly lowerPrice: boolean;
    readonly raisePrice: boolean;
    readonly marketing: boolean;
    readonly processors: boolean;
    readonly memory: boolean;
    readonly wireBuyer: boolean;
  };
}

/** Pure function of state (ARCH-5). */
export function getViewModel(_game: Game): ViewModel {
  return notImplemented("getViewModel");
}
