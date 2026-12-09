import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * This account's flood cap: the requests it may make per 10 seconds and per minute (a dashboard
 * key: its own, separate bucket). Accounts can hold different caps; this is yours.
 */
export type FloodCap1 = {
  per10S: number;
  perMin: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const floodCap1Schema: Schema<FloodCap1> = s.object<FloodCap1>(
  {
    per10S: s.int(),
    perMin: s.int(),
    _keysMap: {
      per10S: "per_10s",
      perMin: "per_min",
    },
  },
  { additionalProperties: s.json() },
);
