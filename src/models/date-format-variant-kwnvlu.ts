import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * `iso` (default, second-precision ISO-8601 UTC) or `unix` (epoch seconds) for `commence_time`,
 * `from_commence_time`, `state_since`, `first_seen`, `at` and `meta.as_of`. `board_version`,
 * `X-OddsRelay-Version` and `meta.processed_at` never change.
 */
export const DateFormatVariantKwnvlu = {
  Iso: "iso",
  Unix: "unix",
} as const;
export type DateFormatVariantKwnvlu =
  | (typeof DateFormatVariantKwnvlu)[keyof typeof DateFormatVariantKwnvlu]
  | (string & {});

export const dateFormatVariantKwnvluSchema: EnumSchema<DateFormatVariantKwnvlu> =
  s.enumOf<DateFormatVariantKwnvlu>(DateFormatVariantKwnvlu);
