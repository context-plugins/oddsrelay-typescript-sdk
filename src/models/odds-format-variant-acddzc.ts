import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * `decimal` (default) or `american` (a signed integer; null for a price at or below 1.0).
 * `standard` and `dutching` serve decimal only: anything else is 400.
 */
export const OddsFormatVariantAcddzc = {
  Decimal: "decimal",
  American: "american",
} as const;
export type OddsFormatVariantAcddzc =
  | (typeof OddsFormatVariantAcddzc)[keyof typeof OddsFormatVariantAcddzc]
  | (string & {});

export const oddsFormatVariantAcddzcSchema: EnumSchema<OddsFormatVariantAcddzc> =
  s.enumOf<OddsFormatVariantAcddzc>(OddsFormatVariantAcddzc);
