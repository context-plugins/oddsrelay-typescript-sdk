import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { error5Schema, type Error5 } from "./error5.js";

/** Every JSON 4xx and 5xx this API writes. */
export type Error500 = {
  error: Error5;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const error500Schema: Schema<Error500> = s.object<Error500>(
  {
    error: error5Schema,
  },
  { additionalProperties: s.json() },
);
