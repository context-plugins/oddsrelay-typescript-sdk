import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { rawOutcomeSchema, type RawOutcome } from "./raw-outcome.js";
import { lastUpdateMarketSchema, type LastUpdateMarket } from "./unions/last-update-market.js";

export type Market = {
  key: string;
  /**
   * When this venue's market last changed, to the second: a price, lay price, `available` or
   * `back_available` moved, an outcome appeared or was withdrawn, or the market reached this event
   * from another listing of it (a merge or re-key). It never goes backwards while the market stays.
   * It is when we saw the change, not when the bookmaker made it, and it reaches the board shortly
   * after: overlap `updatedSince` by 15 s. A venue's rows coming back after a few seconds off the
   * board can move it with no price changed, and so can a restart of our raw service, once: dedupe
   * on content. It is not a heartbeat: a quiet venue's `last_update` ages while the venue is still
   * read (venue freshness is `last_seen` in keyed `/v2/coverage`).
   */
  lastUpdate: LastUpdateMarket;
  outcomes: RawOutcome[];
  /**
   * A market sold each-way (`outright_winner`, golf's `outright_winner_ew_<places>`, an exchange's
   * `outright_each_way`; golf, horse and greyhound racing): the places paid. Present only with the
   * venue's each-way terms, beside `place_fraction` and `extra_place`; absent on a win-only market.
   */
  places?: number;
  /** The place terms as a fraction of the win odds (`1/5` is 0.2), as on the each-way board. */
  placeFraction?: number;
  /**
   * `true` when the venue pays more places on this market than its standard terms for the event (an
   * extra-places offer).
   */
  extraPlace?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const marketSchema: Schema<Market> = s.object<Market>(
  {
    key: s.string(),
    lastUpdate: lastUpdateMarketSchema,
    outcomes: s.array(s.lazy(() => rawOutcomeSchema)),
    places: s.optional(s.int()),
    placeFraction: s.optional(s.float64()),
    extraPlace: s.optional(s.boolean()),
    _keysMap: {
      lastUpdate: "last_update",
      placeFraction: "place_fraction",
      extraPlace: "extra_place",
    },
  },
  { additionalProperties: s.json() },
);
