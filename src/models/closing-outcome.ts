import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { closeAvailableSchema, type CloseAvailable } from "./unions/close-available.js";
import { closeBackPriceSchema, type CloseBackPrice } from "./unions/close-back-price.js";
import { closeLayPriceSchema, type CloseLayPrice } from "./unions/close-lay-price.js";
import { closePriceSchema, type ClosePrice } from "./unions/close-price.js";
import { highSchema, type High } from "./unions/high.js";
import { lowSchema, type Low } from "./unions/low.js";
import { openAvailableSchema, type OpenAvailable } from "./unions/open-available.js";
import { openBackPriceSchema, type OpenBackPrice } from "./unions/open-back-price.js";
import { openLayPriceSchema, type OpenLayPrice } from "./unions/open-lay-price.js";
import { openPriceSchema, type OpenPrice } from "./unions/open-price.js";

/**
 * One outcome's line on its event's kick-off day (UTC), up to kick-off: every column the closing
 * file carries beside the event's, the venue's, the market's and the outcome's own (numbers as
 * numbers, times as written). A bookmaker's price is `open_price` / `close_price`; the
 * `_back_price`, `_lay_price` and `_available` pairs are a lay-quoting venue's, null for a
 * bookmaker.
 */
export type ClosingOutcome = {
  name: string | null;
  /** 0, 1, … numbering outcomes of one name in one market. */
  ord?: number;
  /**
   * When the outcome was first seen on its kick-off day (UTC; 00:00 if it was already listed);
   * `open_price` is its price then.
   */
  openAt?: string | null;
  openPrice?: OpenPrice;
  openBackPrice?: OpenBackPrice;
  openLayPrice?: OpenLayPrice;
  openAvailable?: OpenAvailable;
  /** When its last state before kick-off was taken (null: none before it). */
  closeAt?: string | null;
  closePrice?: ClosePrice;
  closeBackPrice?: CloseBackPrice;
  closeLayPrice?: CloseLayPrice;
  closeAvailable?: CloseAvailable;
  /** The highest price on its kick-off day (UTC) up to kick-off. */
  high?: High;
  /** The lowest price on its kick-off day (UTC) up to kick-off. */
  low?: Low;
  /** How many times the price moved on its kick-off day (UTC) up to kick-off. */
  moves?: number | null;
  /** The same instant as `open_at`: when the outcome was first seen on its kick-off day (UTC). */
  firstSeen?: string | null;
  /** When it was last on the board. */
  lastSeen?: string | null;
  /** true: still on the board after kick-off. */
  inplaySeen?: boolean | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const closingOutcomeSchema: Schema<ClosingOutcome> = s.object<ClosingOutcome>(
  {
    name: s.nullable(s.string()),
    ord: s.optional(s.int()),
    openAt: s.optionalNullable(s.string()),
    openPrice: s.optional(s.lazy(() => openPriceSchema)),
    openBackPrice: s.optional(s.lazy(() => openBackPriceSchema)),
    openLayPrice: s.optional(s.lazy(() => openLayPriceSchema)),
    openAvailable: s.optional(s.lazy(() => openAvailableSchema)),
    closeAt: s.optionalNullable(s.string()),
    closePrice: s.optional(s.lazy(() => closePriceSchema)),
    closeBackPrice: s.optional(s.lazy(() => closeBackPriceSchema)),
    closeLayPrice: s.optional(s.lazy(() => closeLayPriceSchema)),
    closeAvailable: s.optional(s.lazy(() => closeAvailableSchema)),
    high: s.optional(s.lazy(() => highSchema)),
    low: s.optional(s.lazy(() => lowSchema)),
    moves: s.optionalNullable(s.int()),
    firstSeen: s.optionalNullable(s.string()),
    lastSeen: s.optionalNullable(s.string()),
    inplaySeen: s.optionalNullable(s.boolean()),
    _keysMap: {
      openAt: "open_at",
      openPrice: "open_price",
      openBackPrice: "open_back_price",
      openLayPrice: "open_lay_price",
      openAvailable: "open_available",
      closeAt: "close_at",
      closePrice: "close_price",
      closeBackPrice: "close_back_price",
      closeLayPrice: "close_lay_price",
      closeAvailable: "close_available",
      firstSeen: "first_seen",
      lastSeen: "last_seen",
      inplaySeen: "inplay_seen",
    },
  },
  { additionalProperties: s.json() },
);
