import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { closingEventSchema, type ClosingEvent } from "./closing-event.js";
import { meta11Schema, type Meta11 } from "./meta11.js";

export type ClosingEnvelope = {
  meta: Meta11;
  data: ClosingEvent[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const closingEnvelopeSchema: Schema<ClosingEnvelope> = s.object<ClosingEnvelope>(
  {
    meta: meta11Schema,
    data: s.array(s.lazy(() => closingEventSchema)),
  },
  { additionalProperties: s.json() },
);
