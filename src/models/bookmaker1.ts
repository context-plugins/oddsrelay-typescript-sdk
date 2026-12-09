import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { market1Schema, type Market1 } from "./market1.js";

export type Bookmaker1 = {
  key?: string;
  markets?: Market1[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bookmaker1Schema: Schema<Bookmaker1> = s.object<Bookmaker1>(
  {
    key: s.optional(s.string()),
    markets: s.optional(s.array(s.lazy(() => market1Schema))),
  },
  { additionalProperties: s.json() },
);
