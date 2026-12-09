import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { quoteSchema, type Quote } from "../quote.js";
import { rawEvent1Schema, type RawEvent1 } from "../raw-event1.js";

export type V2OddsEventResponse = RawEvent1 | Quote;

export const v2OddsEventResponseSchema: Schema<V2OddsEventResponse> = s.of<V2OddsEventResponse>(
  s.union([s.lazy(() => rawEvent1Schema), s.lazy(() => quoteSchema)]),
);
