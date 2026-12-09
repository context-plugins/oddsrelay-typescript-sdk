import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { error44Schema, type Error44 } from "./error44.js";

export type V2Spotlight404Error = {
  error: Error44;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2Spotlight404ErrorSchema: Schema<V2Spotlight404Error> = s.object<V2Spotlight404Error>(
  {
    error: error44Schema,
  },
  { additionalProperties: s.json() },
);
