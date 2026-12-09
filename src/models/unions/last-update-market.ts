import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/**
 * When this venue's market last changed, to the second: a price, lay price, `available` or
 * `back_available` moved, an outcome appeared or was withdrawn, or the market reached this event
 * from another listing of it (a merge or re-key). It never goes backwards while the market stays.
 * It is when we saw the change, not when the bookmaker made it, and it reaches the board shortly
 * after: overlap `updatedSince` by 15 s. A venue's rows coming back after a few seconds off the
 * board can move it with no price changed, and so can a restart of our raw service, once: dedupe on
 * content. It is not a heartbeat: a quiet venue's `last_update` ages while the venue is still read
 * (venue freshness is `last_seen` in keyed `/v2/coverage`).
 */
export type LastUpdateMarket = unknown;

export const lastUpdateMarketSchema: Schema<LastUpdateMarket> = s.of<LastUpdateMarket>(
  s.union([s.string(), s.int(), s.unknown()]),
);
