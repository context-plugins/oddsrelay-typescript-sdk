import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { error44Schema, type Error44 } from "./error44.js";

export type Error4042 = {
  error: Error44;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const error4042Schema: Schema<Error4042> = s.object<Error4042>(
  {
    error: error44Schema,
  },
  { additionalProperties: s.json() },
);
