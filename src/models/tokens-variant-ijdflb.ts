import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { limitSchema, type Limit } from "./unions/limit.js";
import { remainingSchema, type Remaining } from "./unions/remaining.js";

export type TokensVariantIjdflb = {
  used: number | null;
  remaining: Remaining;
  limit: Limit;
  /** When the pool resets; on a trial, the trial's end when that comes first. */
  resetsAt: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tokensVariantIjdflbSchema: Schema<TokensVariantIjdflb> = s.object<TokensVariantIjdflb>(
  {
    used: s.nullable(s.int()),
    remaining: remainingSchema,
    limit: limitSchema,
    resetsAt: s.nullable(s.string()),
    _keysMap: {
      resetsAt: "resets_at",
    },
  },
  { additionalProperties: s.json() },
);
