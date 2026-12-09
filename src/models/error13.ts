import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { reasonSchema, type Reason } from "./reason.js";
import { typeSchema, type Type } from "./type.js";

export type Error13 = {
  /** Stable machine code; branch on this, never on `message`. @default "since_expired" */
  code?: "since_expired";
  /** Human text; may change. */
  message: string;
  /** `or_req_` + 32 hex, as `X-OddsRelay-Request-Id`. */
  requestId: string;
  type?: Type;
  /**
   * `unknown_sport` (sport key bases), `unknown_bookmaker`, `unknown_exchange`,
   * `bookmaker_not_in_plan` (your plan's bookmakers, or your account scope's, in the call's
   * region), `sport_not_in_plan`, `market_not_in_plan` and `exchange_not_in_plan` (the scope's list
   * for that product): the values accepted, sorted. `unknown_market`: the market keys this product
   * carries, sorted (keyless `/v2/coverage`'s `markets`); a key another product carries may also be
   * accepted on this route, and matches nothing here.
   */
  valid?: string[];
  /**
   * `unknown_market` only, when another product carries the market: those products, sorted, as the
   * `{type}` of `/v2/odds/{type}` (or `raw`). Left out when no product carries it.
   */
  products?: string[];
  reason?: Reason;
  /** `account_suspended` only. */
  dashboardUrl?: string;
  /**
   * `date_out_of_range` only: the region's floor — nothing earlier is ever served. On `uk`
   * 2026-10-15T00:00:00.000Z (the recorded data starts 2026-10-17T00:00:00Z: an instant between the
   * two is 404 `no_history`); on an international code its archive's first day,
   * 2026-11-16T00:00:00.000Z.
   */
  earliest?: string;
  /**
   * `date_out_of_range` only: the archive's newest instant — its newest checkpoint's board version
   * plus one hour (checkpoints are cut nightly for the previous UTC day).
   */
  latest?: string;
  /** The oldest `since` this lane serves now. */
  oldestSince: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const error13Properties: s.Shape<Error13> = {
  code: s.defaulted(s.literal("since_expired"), "since_expired"),
  message: s.string(),
  requestId: s.string(),
  type: s.optional(s.lazy(() => typeSchema)),
  valid: s.optional(s.array(s.string())),
  products: s.optional(s.array(s.string())),
  reason: s.optional(s.lazy(() => reasonSchema)),
  dashboardUrl: s.optional(s.string()),
  earliest: s.optional(s.string()),
  latest: s.optional(s.string()),
  oldestSince: s.string(),
  _keysMap: {
    requestId: "request_id",
    dashboardUrl: "dashboard_url",
    oldestSince: "oldest_since",
  },
};

export const error13InternalSchema: Schema<Error13> = s.object<Error13>(error13Properties, {
  additionalProperties: s.json(),
});

export const error13Schema: Schema<Error13> = s.lazySchema(() =>
  s.object<Error13>(
    {
      ...error13Properties,
      oldestSince: s.string().check(s.pattern("^[0-9a-f]{8}\\.[0-9]+$")),
    },
    { additionalProperties: s.json() },
  ),
);
