import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { availableSchema, type Available } from "./unions/available.js";
import { backPriceSchema, type BackPrice } from "./unions/back-price.js";
import { layPriceSchema, type LayPrice } from "./unions/lay-price.js";
import { priceSchema, type Price } from "./unions/price.js";

/**
 * One outcome's price at one board version: a bookmaker's `price`, or an exchange's
 * `back_price`/`lay_price`/`available`; `removed: true` when the outcome left. The first rows of a
 * first page are the event's prices at `from`; every later row is a change.
 */
export type ChangeRow = {
  /** The board version it took effect. */
  timestamp: string;
  /** The id it was recorded under (an id merged into the event keeps its own until the merge). */
  eventId: string;
  bookmaker: string;
  market: string;
  outcome: string | null;
  /** Only on the second (1) and later outcome of one name in one market. */
  index?: number;
  price?: Price;
  backPrice?: BackPrice;
  layPrice?: LayPrice;
  available?: Available;
  removed?: boolean;
  /** When the venue last moved that market. */
  lastUpdate: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const changeRowSchema: Schema<ChangeRow> = s.object<ChangeRow>(
  {
    timestamp: s.string(),
    eventId: s.string(),
    bookmaker: s.string(),
    market: s.string(),
    outcome: s.nullable(s.string()),
    index: s.optional(s.int()),
    price: s.optional(s.lazy(() => priceSchema)),
    backPrice: s.optional(s.lazy(() => backPriceSchema)),
    layPrice: s.optional(s.lazy(() => layPriceSchema)),
    available: s.optional(s.lazy(() => availableSchema)),
    removed: s.optional(s.boolean()),
    lastUpdate: s.nullable(s.string()),
    _keysMap: {
      eventId: "event_id",
      backPrice: "back_price",
      layPrice: "lay_price",
      lastUpdate: "last_update",
    },
  },
  { additionalProperties: s.json() },
);
