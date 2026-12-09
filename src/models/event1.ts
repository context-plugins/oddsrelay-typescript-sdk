import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { reason2Schema, type Reason2 } from "./reason2.js";
import { atBookmaker2Schema, type AtBookmaker2 } from "./unions/at-bookmaker2.js";

export type Event1 = {
  id: string;
  /** When the board dropped it: ISO-8601 UTC, or epoch seconds under `dateFormat=unix`. */
  at: AtBookmaker2;
  reason: Reason2;
  /** `merged` only: the surviving event id. */
  mergedInto?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const event1Schema: Schema<Event1> = s.object<Event1>(
  {
    id: s.string(),
    at: atBookmaker2Schema,
    reason: reason2Schema,
    mergedInto: s.optional(s.string()),
    _keysMap: {
      mergedInto: "merged_into",
    },
  },
  { additionalProperties: s.json() },
);
