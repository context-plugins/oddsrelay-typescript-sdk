import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Gap = {
  timestamp?: string;
  why?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gapSchema: Schema<Gap> = s.object<Gap>(
  {
    timestamp: s.optional(s.string()),
    why: s.optionalNullable(s.string()),
  },
  { additionalProperties: s.json() },
);
