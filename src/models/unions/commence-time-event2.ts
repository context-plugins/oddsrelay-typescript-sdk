import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/**
 * The kick-off (UTC). It moves when the fixture is rescheduled: it follows the exchange where one
 * lists the event, else most bookmakers.
 */
export type CommenceTimeEvent2 = unknown;

export const commenceTimeEvent2Schema: Schema<CommenceTimeEvent2> = s.of<CommenceTimeEvent2>(
  s.union([s.string(), s.int(), s.unknown()]),
);
