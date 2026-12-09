import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Venue2 = {
  key: string;
  name: string;
  regions: string[];
  isExchange: boolean;
  feeModel?: unknown;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const venue2Schema: Schema<Venue2> = s.object<Venue2>(
  {
    key: s.string(),
    name: s.string(),
    regions: s.array(s.string()),
    isExchange: s.boolean(),
    feeModel: s.optional(s.unknown()),
    _keysMap: {
      isExchange: "is_exchange",
      feeModel: "fee_model",
    },
  },
  { additionalProperties: s.json() },
);
