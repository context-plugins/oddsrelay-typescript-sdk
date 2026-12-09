import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { error5Schema, type Error5 } from "./error5.js";

export type V2OpenapiJson500Error = {
  error: Error5;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2OpenapiJson500ErrorSchema: Schema<V2OpenapiJson500Error> = s.object<V2OpenapiJson500Error>(
  {
    error: error5Schema,
  },
  { additionalProperties: s.json() },
);
