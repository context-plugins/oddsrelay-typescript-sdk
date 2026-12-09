import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { error9Schema, type Error9 } from "./error9.js";

export type Error4002 = {
  error: Error9;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const error4002Schema: Schema<Error4002> = s.object<Error4002>(
  {
    error: error9Schema,
  },
  { additionalProperties: s.json() },
);
