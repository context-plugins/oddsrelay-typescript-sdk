import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { historicalRawEnvelopeSchema, type HistoricalRawEnvelope } from "../historical-raw-envelope.js";
import { quoteSchema, type Quote } from "../quote.js";
import { rawEventSchema, type RawEvent } from "../raw-event.js";

export type V2HistoricalOddsRawResponse = Quote | RawEvent[] | HistoricalRawEnvelope;

export const v2HistoricalOddsRawResponseSchema: Schema<V2HistoricalOddsRawResponse> =
  s.of<V2HistoricalOddsRawResponse>(
    s.union([
      s.lazy(() => quoteSchema),
      s.array(s.lazy(() => rawEventSchema)),
      s.lazy(() => historicalRawEnvelopeSchema),
    ]),
  );
