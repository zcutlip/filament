import type { Game } from "./game";
import { addMem, addProc, canAffordAdd } from "./systems/computation";
import { clipClick, makeClipper, makeMegaClipper } from "./systems/manufacturing";
import { buyAds, lowerPrice, raisePrice } from "./systems/sales";
import { buyWire } from "./systems/wire";

/**
 * Player buttons with core effects built so far (spec 02 §6.5–6.6, 01
 * §§4–7). Sliders, selectors and later-section buttons land with their
 * owning batches.
 */
export type CommandType =
  | "clipClick"
  | "makeClipper"
  | "makeMegaClipper"
  | "buyWire"
  | "buyAds"
  | "raisePrice"
  | "lowerPrice"
  | "addProc"
  | "addMem"
  | "toggleWireBuyer";

/**
 * A player action (ARCH-4). The catalog of concrete command types is derived
 * from the buttons, sliders and selectors in spec 02 and is added with those
 * batches; this is the transport envelope every command shares.
 */
export interface Command {
  readonly type: CommandType;
  readonly args?: Readonly<Record<string, unknown>>;
}

/** Result of executing a command (ARCH-4). */
export type CommandResult =
  | { readonly status: "accepted" }
  | { readonly status: "rejected"; readonly reason: string };

function assertNever(value: never): never {
  throw new Error(`unknown command: ${JSON.stringify(value)}`);
}

/**
 * Validates and executes one command at the moment it runs (00 §4 item 3).
 * Each guard mirrors its button's enable rule (spec 02 §6); a rejected
 * command leaves state untouched. UI input, API calls and replays all use
 * this path (ARCH-4).
 */
export function executeCommand(game: Game, command: Command): CommandResult {
  const state = game.state;
  switch (command.type) {
    case "clipClick":
      if (state.wire < 1) {
        return { status: "rejected", reason: "no wire" };
      }
      clipClick(state, 1);
      return { status: "accepted" };
    case "makeClipper":
      if (state.funds < state.clipperCost) {
        return { status: "rejected", reason: "insufficient funds" };
      }
      makeClipper(state);
      return { status: "accepted" };
    case "makeMegaClipper":
      if (state.funds < state.megaClipperCost) {
        return { status: "rejected", reason: "insufficient funds" };
      }
      makeMegaClipper(state);
      return { status: "accepted" };
    case "buyWire":
      if (state.funds < state.wireCost) {
        return { status: "rejected", reason: "insufficient funds" };
      }
      buyWire(state);
      return { status: "accepted" };
    case "buyAds":
      if (state.funds < state.adCost) {
        return { status: "rejected", reason: "insufficient funds" };
      }
      buyAds(state);
      return { status: "accepted" };
    case "raisePrice":
      raisePrice(state);
      return { status: "accepted" };
    case "lowerPrice":
      if (state.margin <= 0.01) {
        return { status: "rejected", reason: "price floor" };
      }
      lowerPrice(state);
      return { status: "accepted" };
    case "addProc":
      if (!canAffordAdd(state)) {
        return { status: "rejected", reason: "no capacity" };
      }
      addProc(state);
      return { status: "accepted" };
    case "addMem":
      if (!canAffordAdd(state)) {
        return { status: "rejected", reason: "no capacity" };
      }
      addMem(state);
      return { status: "accepted" };
    case "toggleWireBuyer":
      state.wireBuyerStatus = state.wireBuyerStatus === 1 ? 0 : 1;
      return { status: "accepted" };
    default:
      return assertNever(command.type);
  }
}
