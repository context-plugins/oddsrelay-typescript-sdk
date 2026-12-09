import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * `false`: leave out `available` beside an exchange's `lay_price`. Default `true`. `true` or
 * `false`, else 400.
 */
export const BookmakersOnlyVariantVgaztr = {
  True: "true",
  False: "false",
} as const;
export type BookmakersOnlyVariantVgaztr =
  | (typeof BookmakersOnlyVariantVgaztr)[keyof typeof BookmakersOnlyVariantVgaztr]
  | (string & {});

export const bookmakersOnlyVariantVgaztrSchema: EnumSchema<BookmakersOnlyVariantVgaztr> =
  s.enumOf<BookmakersOnlyVariantVgaztr>(BookmakersOnlyVariantVgaztr);
