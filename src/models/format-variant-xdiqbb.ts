import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * `envelope` (default): `{meta, data}`. `bare`: the `data` array alone, `meta` moved to `X-*`
 * headers.
 */
export const FormatVariantXdiqbb = {
  Envelope: "envelope",
  Bare: "bare",
} as const;
export type FormatVariantXdiqbb =
  | (typeof FormatVariantXdiqbb)[keyof typeof FormatVariantXdiqbb]
  | (string & {});

export const formatVariantXdiqbbSchema: EnumSchema<FormatVariantXdiqbb> =
  s.enumOf<FormatVariantXdiqbb>(FormatVariantXdiqbb);
