import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { historicalInternalSchema, historicalSchema, type Historical } from "./historical.js";

/**
 * One region's prices: every product's whole-call points and the points of each filter that narrows
 * it, and, when historical odds are sold there, their prices.
 */
export type PriceRegion = {
  /**
   * Per product slug: `whole` (a positive integer: the whole call's points) and `dims` (the filters
   * that narrow its price).
   */
  products: Record<string, unknown>;
  /** Per product slug and filter (`dims`): each value's points. */
  points?: Record<string, unknown>;
  historical?: Historical;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const priceRegionProperties: s.Shape<PriceRegion> = {
  products: s.record(s.string(), s.unknown()),
  points: s.optional(s.record(s.string(), s.unknown())),
  historical: s.optional(s.lazy(() => historicalInternalSchema)),
};

export const priceRegionInternalSchema: Schema<PriceRegion> = s.object<PriceRegion>(priceRegionProperties, {
  additionalProperties: s.json(),
});

export const priceRegionSchema: Schema<PriceRegion> = s.lazySchema(() =>
  s.object<PriceRegion>(
    {
      ...priceRegionProperties,
      historical: s.optional(s.lazy(() => historicalSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
