import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { closingEnvelopeSchema, type ClosingEnvelope } from "../closing-envelope.js";
import { quoteSchema, type Quote } from "../quote.js";

export type V2HistoricalClosingResponse = Quote | ClosingEnvelope;

export const v2HistoricalClosingResponseSchema: Schema<V2HistoricalClosingResponse> =
  s.of<V2HistoricalClosingResponse>(
    s.union([s.lazy(() => quoteSchema), s.lazy(() => closingEnvelopeSchema)]),
  );
