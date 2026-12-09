import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { error5Schema, type Error5 } from "./error5.js";

export type Error500Error = {
  error: Error5;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const error500ErrorSchema: Schema<Error500Error> = s.object<Error500Error>(
  {
    error: error5Schema,
  },
  { additionalProperties: s.json() },
);
