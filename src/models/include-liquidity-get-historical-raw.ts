import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * `false`: leave out an exchange's stakes, `available` beside its `lay_price` and `back_available`
 * beside its back price. Default `true`. `true` or `false`, else 400.
 */
export const IncludeLiquidityGetHistoricalRaw = {
  True: "true",
  False: "false",
} as const;
export type IncludeLiquidityGetHistoricalRaw =
  | (typeof IncludeLiquidityGetHistoricalRaw)[keyof typeof IncludeLiquidityGetHistoricalRaw]
  | (string & {});

export const includeLiquidityGetHistoricalRawSchema: EnumSchema<IncludeLiquidityGetHistoricalRaw> =
  s.enumOf<IncludeLiquidityGetHistoricalRaw>(IncludeLiquidityGetHistoricalRaw);
