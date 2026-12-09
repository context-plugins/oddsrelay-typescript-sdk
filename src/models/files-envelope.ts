import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { historicalFileSchema, type HistoricalFile } from "./historical-file.js";
import { meta1Schema, type Meta1 } from "./meta1.js";

export type FilesEnvelope = {
  meta: Meta1;
  data: HistoricalFile[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const filesEnvelopeSchema: Schema<FilesEnvelope> = s.object<FilesEnvelope>(
  {
    meta: meta1Schema,
    data: s.array(s.lazy(() => historicalFileSchema)),
  },
  { additionalProperties: s.json() },
);
