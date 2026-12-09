import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { rawOutcome1Schema, type RawOutcome1 } from "./raw-outcome1.js";
import { lastUpdateMarket2Schema, type LastUpdateMarket2 } from "./unions/last-update-market2.js";

export type Market2 = {
  key: string;
  /**
   * When this venue's market last changed (second precision): a price, a lay price or `available`
   * moved, or a row appeared, including a venue's rows coming back after a few seconds off the
   * board (see the Freshness note). A service restart can also move it once with nothing changed:
   * dedupe on content. It is not a heartbeat: a quiet venue's `last_update` ages while the venue is
   * still read (venue freshness is `last_seen` in keyed `/v2/coverage`).
   */
  lastUpdate: LastUpdateMarket2;
  outcomes: RawOutcome1[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const market2Schema: Schema<Market2> = s.object<Market2>(
  {
    key: s.string(),
    lastUpdate: lastUpdateMarket2Schema,
    outcomes: s.array(s.lazy(() => rawOutcome1Schema)),
    _keysMap: {
      lastUpdate: "last_update",
    },
  },
  { additionalProperties: s.json() },
);
