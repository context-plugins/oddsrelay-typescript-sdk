import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** The board time (`X-Processed-At`). */
export type ProcessedAtMatchedMeta = string | number;

export const processedAtMatchedMetaSchema: Schema<ProcessedAtMatchedMeta> = s.of<ProcessedAtMatchedMeta>(
  s.union([s.string(), s.int()]),
);
