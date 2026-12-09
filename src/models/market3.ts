import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { atBookmaker2Schema, type AtBookmaker2 } from "./unions/at-bookmaker2.js";

export type Market3 = {
  eventId: string;
  bookmaker: string;
  /** The market key that left that bookmaker's event. */
  market: string;
  /** When the board dropped it: ISO-8601 UTC, or epoch seconds under `dateFormat=unix`. */
  at: AtBookmaker2;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const market3Schema: Schema<Market3> = s.object<Market3>(
  {
    eventId: s.string(),
    bookmaker: s.string(),
    market: s.string(),
    at: atBookmaker2Schema,
    _keysMap: {
      eventId: "event_id",
    },
  },
  { additionalProperties: s.json() },
);
