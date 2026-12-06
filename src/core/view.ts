import type { Game } from "./game";
import { fmtGrouped, fmtMoney, numberCruncher } from "./format";
import { canAffordAdd } from "./systems/computation";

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
export function getViewModel(game: Game): ViewModel {
  const state = game.state;
  const phase1 = state.humanFlag === 1;
  const canAffordCompute = canAffordAdd(state);
  return {
    tick: state.ticks,
    clipsHeader: fmtGrouped(Math.ceil(state.clips)),
    clipsTooltip: numberCruncher(state.clips, 1),
    businessVisible: phase1,
    funds: `$${fmtMoney(state.funds)}`,
    revVisible: state.revPerSecFlag === 1,
    avgRev: `$${fmtMoney(state.avgRev)}`,
    avgClipsSold: fmtGrouped(Math.round(state.avgSales)),
    unsoldInventory: fmtGrouped(Math.floor(state.unsoldClips)),
    margin: state.margin.toFixed(2),
    demand: `${fmtGrouped(Math.round(state.demand * 10))}%`,
    marketingLevel: state.marketingLvl,
    adCost: `$${fmtMoney(state.adCost)}`,
    manufacturingVisible: phase1,
    clipRate: fmtGrouped(state.clipRate),
    wireBuyerVisible: state.wireBuyerFlag === 1,
    wireBuyerStatus: state.wireBuyerStatus === 1 ? "ON" : "OFF",
    wire: fmtGrouped(Math.floor(state.wire)),
    wireUnit: state.wire === 1 ? "inch" : "inches",
    wireCost: String(state.wireCost),
    autoClipperVisible: state.autoClipperFlag === 1,
    clipmakerLevel: state.clipmakerLevel,
    clipperCost: `$${fmtMoney(state.clipperCost)}`,
    megaClipperVisible: state.megaClipperFlag === 1,
    megaClipperLevel: state.megaClipperLevel,
    megaClipperCost: `$${fmtMoney(state.megaClipperCost)}`,
    trustVisible: phase1,
    trust: fmtGrouped(Math.floor(state.trust)),
    nextTrust: fmtGrouped(Math.floor(state.nextTrust)),
    operations: fmtGrouped(Math.floor(state.operations)),
    maxOperations: fmtGrouped(state.memory * 1000),
    creativityVisible: state.creativityOn,
    creativity: fmtGrouped(Math.round(state.creativity)),
    enables: {
      makePaperclip: state.wire >= 1,
      wire: state.funds >= state.wireCost,
      autoClipper: state.funds >= state.clipperCost,
      megaClipper: state.funds >= state.megaClipperCost,
      lowerPrice: state.margin > 0.01,
      raisePrice: true,
      marketing: state.funds >= state.adCost,
      processors: canAffordCompute,
      memory: canAffordCompute,
      wireBuyer: true,
    },
  };
}
