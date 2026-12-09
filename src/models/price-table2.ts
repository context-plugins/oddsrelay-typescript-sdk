import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { priceRegionInternalSchema, priceRegionSchema, type PriceRegion } from "./price-region.js";
import { recentSchema, type Recent } from "./recent.js";

/**
 * The price table the feed prices every call from, byte for byte. A call costs max(1, ceil(whole x
 * each named filter's points / 100)).
 */
export type PriceTable2 = {
  rateCard: string;
  provisional?: boolean;
  capturedAt?: string;
  recent: Recent;
  /** One price table per region code (`uk`). */
  regions: Record<string, PriceRegion>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const priceTable2Properties: s.Shape<PriceTable2> = {
  rateCard: s.string(),
  provisional: s.optional(s.boolean()),
  capturedAt: s.optional(s.string()),
  recent: recentSchema,
  regions: s.record(
    s.string(),
    s.lazy(() => priceRegionInternalSchema),
  ),
  _keysMap: {
    rateCard: "rate_card",
    capturedAt: "captured_at",
  },
};

export const priceTable2InternalSchema: Schema<PriceTable2> = s.object<PriceTable2>(priceTable2Properties, {
  additionalProperties: s.json(),
});

export const priceTable2Schema: Schema<PriceTable2> = s.lazySchema(() =>
  s.object<PriceTable2>(
    {
      ...priceTable2Properties,
      regions: s.record(
        s.string(),
        s.lazy(() => priceRegionSchema),
      ),
    },
    { additionalProperties: s.json() },
  ),
);
