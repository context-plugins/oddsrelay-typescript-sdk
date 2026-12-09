import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { errorSchema, type Error } from "./error.js";

export type Error429 = {
  error: Error;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const error429Schema: Schema<Error429> = s.object<Error429>(
  {
    error: errorSchema,
  },
  { additionalProperties: s.json() },
);
