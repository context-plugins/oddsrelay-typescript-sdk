import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { historicalEventEnvelopeSchema, type HistoricalEventEnvelope } from "../historical-event-envelope.js";
import { quoteSchema, type Quote } from "../quote.js";

export type V2HistoricalEventsOddsResponse = Quote | HistoricalEventEnvelope;

export const v2HistoricalEventsOddsResponseSchema: Schema<V2HistoricalEventsOddsResponse> =
  s.of<V2HistoricalEventsOddsResponse>(
    s.union([s.lazy(() => quoteSchema), s.lazy(() => historicalEventEnvelopeSchema)]),
  );
