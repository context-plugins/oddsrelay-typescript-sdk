import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { changeRowSchema, type ChangeRow } from "./change-row.js";
import { meta2Schema, type Meta2 } from "./meta2.js";

export type HistoricalEventEnvelope = {
  meta: Meta2;
  data: ChangeRow[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const historicalEventEnvelopeSchema: Schema<HistoricalEventEnvelope> =
  s.object<HistoricalEventEnvelope>(
    {
      meta: meta2Schema,
      data: s.array(s.lazy(() => changeRowSchema)),
    },
    { additionalProperties: s.json() },
  );
