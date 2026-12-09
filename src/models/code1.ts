import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Stable machine code; branch on this, never on `message`. */
export const Code1 = {
  AccountSuspended: "account_suspended",
  NotInKeyScope: "not_in_key_scope",
  ProductNotInRegion: "product_not_in_region",
  OriginNotAllowed: "origin_not_allowed",
  RegionNotInScope: "region_not_in_scope",
  BookmakerNotInRegion: "bookmaker_not_in_region",
  BookmakerNotInPlan: "bookmaker_not_in_plan",
  SportNotInPlan: "sport_not_in_plan",
  MarketNotInPlan: "market_not_in_plan",
  ExchangeNotInPlan: "exchange_not_in_plan",
  SchemaNotInScope: "schema_not_in_scope",
} as const;
export type Code1 = (typeof Code1)[keyof typeof Code1] | (string & {});

export const code1Schema: EnumSchema<Code1> = s.enumOf<Code1>(Code1);
