import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { error10Schema, type Error10 } from "./error10.js";

export type V2Spotlight400ErrorGetSpotlight = {
  error: Error10;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2Spotlight400ErrorGetSpotlightSchema: Schema<V2Spotlight400ErrorGetSpotlight> =
  s.object<V2Spotlight400ErrorGetSpotlight>(
    {
      error: error10Schema,
    },
    { additionalProperties: s.json() },
  );
