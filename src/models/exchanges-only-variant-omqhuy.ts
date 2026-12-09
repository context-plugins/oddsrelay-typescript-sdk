import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * `true`: exchanges alone. While exchange history is switched off, `true` is 403
 * `exchange_history_unavailable`; beside `bookmakersOnly=true` it is 400.
 */
export const ExchangesOnlyVariantOmqhuy = {
  True: "true",
  False: "false",
} as const;
export type ExchangesOnlyVariantOmqhuy =
  | (typeof ExchangesOnlyVariantOmqhuy)[keyof typeof ExchangesOnlyVariantOmqhuy]
  | (string & {});

export const exchangesOnlyVariantOmqhuySchema: EnumSchema<ExchangesOnlyVariantOmqhuy> =
  s.enumOf<ExchangesOnlyVariantOmqhuy>(ExchangesOnlyVariantOmqhuy);
