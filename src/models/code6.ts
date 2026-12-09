import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Stable machine code; branch on this, never on `message`. */
export const Code6 = {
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
  ExchangeHistoryUnavailable: "exchange_history_unavailable",
  FilesNeedWholeScope: "files_need_whole_scope",
} as const;
export type Code6 = (typeof Code6)[keyof typeof Code6] | (string & {});

export const code6Schema: EnumSchema<Code6> = s.enumOf<Code6>(Code6);
