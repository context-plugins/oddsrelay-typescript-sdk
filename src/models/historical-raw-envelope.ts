import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  metaHistoricalRawEnvelopeSchema,
  type MetaHistoricalRawEnvelope,
} from "./meta-historical-raw-envelope.js";
import { rawEventSchema, type RawEvent } from "./raw-event.js";

export type HistoricalRawEnvelope = {
  meta: MetaHistoricalRawEnvelope;
  data: RawEvent[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const historicalRawEnvelopeSchema: Schema<HistoricalRawEnvelope> = s.object<HistoricalRawEnvelope>(
  {
    meta: metaHistoricalRawEnvelopeSchema,
    data: s.array(s.lazy(() => rawEventSchema)),
  },
  { additionalProperties: s.json() },
);
