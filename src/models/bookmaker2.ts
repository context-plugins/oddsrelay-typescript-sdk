import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { atBookmaker2Schema, type AtBookmaker2 } from "./unions/at-bookmaker2.js";

export type Bookmaker2 = {
  eventId: string;
  /** The bookmaker or exchange key that left the event. */
  bookmaker: string;
  /** When the board dropped it: ISO-8601 UTC, or epoch seconds under `dateFormat=unix`. */
  at: AtBookmaker2;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bookmaker2Schema: Schema<Bookmaker2> = s.object<Bookmaker2>(
  {
    eventId: s.string(),
    bookmaker: s.string(),
    at: atBookmaker2Schema,
    _keysMap: {
      eventId: "event_id",
    },
  },
  { additionalProperties: s.json() },
);
