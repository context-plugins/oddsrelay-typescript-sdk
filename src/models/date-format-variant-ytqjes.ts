import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * `iso` (default, ISO-8601 UTC) or `unix` (integer epoch seconds) for `commence_time`,
 * `processed_at` and `last_update`. `standard` and `dutching` serve iso only: anything else is 400.
 */
export const DateFormatVariantYtqjes = {
  Iso: "iso",
  Unix: "unix",
} as const;
export type DateFormatVariantYtqjes =
  | (typeof DateFormatVariantYtqjes)[keyof typeof DateFormatVariantYtqjes]
  | (string & {});

export const dateFormatVariantYtqjesSchema: EnumSchema<DateFormatVariantYtqjes> =
  s.enumOf<DateFormatVariantYtqjes>(DateFormatVariantYtqjes);
