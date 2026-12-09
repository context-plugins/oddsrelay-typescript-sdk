import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Stable machine code; branch on this, never on `message`. */
export const Code7 = {
  BadRequest: "bad_request",
  MissingParam: "missing_param",
  RegionRequired: "region_required",
  UnknownSport: "unknown_sport",
  UnknownMarket: "unknown_market",
  UnknownBookmaker: "unknown_bookmaker",
  UnknownExchange: "unknown_exchange",
  SportNotServedByThisWorker: "sport_not_served_by_this_worker",
  DateOutOfRange: "date_out_of_range",
} as const;
export type Code7 = (typeof Code7)[keyof typeof Code7] | (string & {});

export const code7Schema: EnumSchema<Code7> = s.enumOf<Code7>(Code7);
