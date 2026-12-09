import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { error10Schema, type Error10 } from "./error10.js";

/** Every JSON 4xx and 5xx this API writes. */
export type ErrorBody2 = {
  error: Error10;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const errorBody2Schema: Schema<ErrorBody2> = s.object<ErrorBody2>(
  {
    error: error10Schema,
  },
  { additionalProperties: s.json() },
);
