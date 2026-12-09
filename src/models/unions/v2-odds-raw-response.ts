import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { quoteSchema, type Quote } from "../quote.js";
import { rawEnvelopeSchema, type RawEnvelope } from "../raw-envelope.js";
import { rawEvent1Schema, type RawEvent1 } from "../raw-event1.js";

export type V2OddsRawResponse = Quote | RawEvent1[] | RawEnvelope;

export const v2OddsRawResponseSchema: Schema<V2OddsRawResponse> = s.of<V2OddsRawResponse>(
  s.union([
    s.lazy(() => quoteSchema),
    s.array(s.lazy(() => rawEvent1Schema)),
    s.lazy(() => rawEnvelopeSchema),
  ]),
);
