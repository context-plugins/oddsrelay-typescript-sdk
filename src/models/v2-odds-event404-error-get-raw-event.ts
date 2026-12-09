import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { error4Schema, type Error4 } from "./error4.js";

export type V2OddsEvent404ErrorGetRawEvent = {
  error: Error4;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2OddsEvent404ErrorGetRawEventSchema: Schema<V2OddsEvent404ErrorGetRawEvent> =
  s.object<V2OddsEvent404ErrorGetRawEvent>(
    {
      error: error4Schema,
    },
    { additionalProperties: s.json() },
  );
