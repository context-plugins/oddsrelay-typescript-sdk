import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { error8Schema, type Error8 } from "./error8.js";

export type Error4032Error = {
  error: Error8;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const error4032ErrorSchema: Schema<Error4032Error> = s.object<Error4032Error>(
  {
    error: error8Schema,
  },
  { additionalProperties: s.json() },
);
