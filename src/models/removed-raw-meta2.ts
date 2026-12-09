import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { bookmaker2Schema, type Bookmaker2 } from "./bookmaker2.js";
import { event1Schema, type Event1 } from "./event1.js";
import { market3Schema, type Market3 } from "./market3.js";

export type RemovedRawMeta2 = {
  events: Event1[];
  bookmakers: Bookmaker2[];
  markets: Market3[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const removedRawMeta2Schema: Schema<RemovedRawMeta2> = s.object<RemovedRawMeta2>(
  {
    events: s.array(s.lazy(() => event1Schema)),
    bookmakers: s.array(s.lazy(() => bookmaker2Schema)),
    markets: s.array(s.lazy(() => market3Schema)),
  },
  { additionalProperties: s.json() },
);
