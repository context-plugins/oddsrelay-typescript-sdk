import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Tokens left, `unlimited`, or null when unknown. */
export type RemainingQuote = unknown;

export const remainingQuoteSchema: Schema<RemainingQuote> = s.of<RemainingQuote>(
  s.union([s.string(), s.int(), s.unknown()]),
);
