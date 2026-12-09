import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { recentSchema, type Recent } from "./recent.js";

export type V2PricingResponse = {
  rateCard: string;
  provisional?: boolean;
  capturedAt?: string;
  recent: Recent;
  regions: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2PricingResponseSchema: Schema<V2PricingResponse> = s.object<V2PricingResponse>(
  {
    rateCard: s.string(),
    provisional: s.optional(s.boolean()),
    capturedAt: s.optional(s.string()),
    recent: recentSchema,
    regions: s.record(s.string(), s.unknown()),
    _keysMap: {
      rateCard: "rate_card",
      capturedAt: "captured_at",
    },
  },
  { additionalProperties: s.json() },
);
