import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { error9Schema, type Error9 } from "./error9.js";

export type Error4002Error = {
  error: Error9;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const error4002ErrorSchema: Schema<Error4002Error> = s.object<Error4002Error>(
  {
    error: error9Schema,
  },
  { additionalProperties: s.json() },
);
