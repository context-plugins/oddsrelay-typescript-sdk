import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { remainingQuoteSchema, type RemainingQuote } from "./unions/remaining-quote.js";

/** `quote=true`: this request's price. Free. */
export type Quote = {
  cost: number;
  /** Tokens left, `unlimited`, or null when unknown. */
  remaining: RemainingQuote;
  rateCard: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const quoteSchema: Schema<Quote> = s.object<Quote>(
  {
    cost: s.int(),
    remaining: remainingQuoteSchema,
    rateCard: s.string(),
    _keysMap: {
      rateCard: "rate_card",
    },
  },
  { additionalProperties: s.json() },
);
