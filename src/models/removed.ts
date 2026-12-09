import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { bookmaker2Schema, type Bookmaker2 } from "./bookmaker2.js";
import { event1Schema, type Event1 } from "./event1.js";
import { market3Schema, type Market3 } from "./market3.js";

/**
 * `updatedSince` calls only, on the first page (envelope): what LEFT the board since
 * `removed_since` and is not back on it now (an event or bookmaker back on it with less names the
 * bookmakers and markets that did not come back), after the call's own filters (region, sports,
 * leagues, bookmakers, markets, eventIds, kick-off window). Apply it before `data`. Times are
 * second-precision UTC, when the board dropped the item. It mirrors the board's own churn — books
 * drop markets and lines all the time (in-play halves, handicap and team-total lines), and a book
 * read late leaves the board until its next read — so an unfiltered few-minute window can name
 * thousands of markets; filters, and polling often, keep it small.
 */
export type Removed = {
  events: Event1[];
  bookmakers: Bookmaker2[];
  markets: Market3[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const removedSchema: Schema<Removed> = s.object<Removed>(
  {
    events: s.array(s.lazy(() => event1Schema)),
    bookmakers: s.array(s.lazy(() => bookmaker2Schema)),
    markets: s.array(s.lazy(() => market3Schema)),
  },
  { additionalProperties: s.json() },
);
