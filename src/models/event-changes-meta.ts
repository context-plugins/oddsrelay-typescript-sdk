import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { asOfSchema, type AsOf } from "./unions/as-of.js";

export type EventChangesMeta = {
  /** @default "events_changes" */
  feedType?: "events_changes";
  region: string;
  /** Always `decimal`: no odds here. @default "decimal" */
  oddsFormat?: "decimal";
  /** `as_of` as millisecond-precision ISO-8601 UTC, whatever `dateFormat` says. */
  processedAt: string;
  /** Rows on this page. */
  count: number;
  version: string;
  /** Always null: page with `next_since`. */
  nextCursor: string | null;
  /** The `since` for your next call. */
  nextSince: string;
  /**
   * True when more of the log lies beyond `next_since` now: call again at once with it (a reply can
   * be empty and still have `more`).
   */
  more: boolean;
  /**
   * The publish instant of the last raw board version the register has applied (its
   * `X-OddsRelay-Version` in ms): second-precision ISO-8601 UTC, or epoch seconds under
   * `dateFormat=unix`.
   */
  asOf: AsOf;
  /**
   * True when the register is more than 120 s behind the raw board or has not reported for 120 s.
   * Keep applying changes, and infer nothing from an event's absence, while it is true.
   */
  stale: boolean;
  /** Whole seconds between the newest raw board version seen and `as_of`. */
  lagS: number;
  /**
   * True while new verdicts are held: keep applying changes, and infer nothing from an event's
   * absence.
   */
  verdictsHeld: boolean;
  /** The oldest `since` this lane serves now (the log keeps 14 days). */
  oldestSince: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const eventChangesMetaProperties: s.Shape<EventChangesMeta> = {
  feedType: s.defaulted(s.literal("events_changes"), "events_changes"),
  region: s.string(),
  oddsFormat: s.defaulted(s.literal("decimal"), "decimal"),
  processedAt: s.string(),
  count: s.int(),
  version: s.string(),
  nextCursor: s.nullable(s.string()),
  nextSince: s.string(),
  more: s.boolean(),
  asOf: asOfSchema,
  stale: s.boolean(),
  lagS: s.int(),
  verdictsHeld: s.boolean(),
  oldestSince: s.string(),
  _keysMap: {
    feedType: "feed_type",
    oddsFormat: "odds_format",
    processedAt: "processed_at",
    nextCursor: "next_cursor",
    nextSince: "next_since",
    asOf: "as_of",
    lagS: "lag_s",
    verdictsHeld: "verdicts_held",
    oldestSince: "oldest_since",
  },
};

export const eventChangesMetaInternalSchema: Schema<EventChangesMeta> = s.object<EventChangesMeta>(
  eventChangesMetaProperties,
  { additionalProperties: s.json() },
);

export const eventChangesMetaSchema: Schema<EventChangesMeta> = s.lazySchema(() =>
  s.object<EventChangesMeta>(
    {
      ...eventChangesMetaProperties,
      nextSince: s.string().check(s.pattern("^[0-9a-f]{8}\\.[0-9]+$")),
      oldestSince: s.string().check(s.pattern("^[0-9a-f]{8}\\.[0-9]+$")),
    },
    { additionalProperties: s.json() },
  ),
);
