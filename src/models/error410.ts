import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { error13InternalSchema, error13Schema, type Error13 } from "./error13.js";

export type Error410 = {
  error: Error13;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const error410Properties: s.Shape<Error410> = {
  error: error13InternalSchema,
};

export const error410InternalSchema: Schema<Error410> = s.object<Error410>(error410Properties, {
  additionalProperties: s.json(),
});

export const error410Schema: Schema<Error410> = s.lazySchema(() =>
  s.object<Error410>(
    {
      ...error410Properties,
      error: error13Schema,
    },
    { additionalProperties: s.json() },
  ),
);
