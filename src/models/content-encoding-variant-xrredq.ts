import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** `gzip` when the body is gzip (see the gzip rules in the description). */
export const ContentEncodingVariantXrredq = {
  Gzip: "gzip",
} as const;
export type ContentEncodingVariantXrredq =
  | (typeof ContentEncodingVariantXrredq)[keyof typeof ContentEncodingVariantXrredq]
  | (string & {});

export const contentEncodingVariantXrredqSchema: EnumSchema<ContentEncodingVariantXrredq> =
  s.enumOf<ContentEncodingVariantXrredq>(ContentEncodingVariantXrredq);
