import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * `iso` (default, ISO-8601 UTC) or `unix` (integer epoch seconds) for `commence_time`,
 * `processed_at`, `last_update`, and raw's `meta.removed_since` and `meta.removed[].at`. `standard`
 * and `dutching` serve iso only: anything else is 400.
 */
export const DateFormatGetHistoricalRaw = {
  Iso: "iso",
  Unix: "unix",
} as const;
export type DateFormatGetHistoricalRaw =
  | (typeof DateFormatGetHistoricalRaw)[keyof typeof DateFormatGetHistoricalRaw]
  | (string & {});

export const dateFormatGetHistoricalRawSchema: EnumSchema<DateFormatGetHistoricalRaw> =
  s.enumOf<DateFormatGetHistoricalRaw>(DateFormatGetHistoricalRaw);
