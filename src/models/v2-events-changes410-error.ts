import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { error13InternalSchema, error13Schema, type Error13 } from "./error13.js";

export type V2EventsChanges410Error = {
  error: Error13;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const v2EventsChanges410ErrorProperties: s.Shape<V2EventsChanges410Error> = {
  error: error13InternalSchema,
};

export const v2EventsChanges410ErrorInternalSchema: Schema<V2EventsChanges410Error> =
  s.object<V2EventsChanges410Error>(v2EventsChanges410ErrorProperties, { additionalProperties: s.json() });

export const v2EventsChanges410ErrorSchema: Schema<V2EventsChanges410Error> = s.lazySchema(() =>
  s.object<V2EventsChanges410Error>(
    {
      ...v2EventsChanges410ErrorProperties,
      error: error13Schema,
    },
    { additionalProperties: s.json() },
  ),
);
