import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { asOfSchema, type AsOf } from "./unions/as-of.js";

export type EventStateMeta = {
  /** @default "events_state" */
  feedType?: "events_state";
  region: string;
  /** Always `decimal`: no odds here. @default "decimal" */
  oddsFormat?: "decimal";
  /** `as_of` as millisecond-precision ISO-8601 UTC, whatever `dateFormat` says. */
  processedAt: string;
  /** Rows on this page. */
  count: number;
  version: string;
  /** The next page's `cursor`; null on the last page and on every `eventIds` call. */
  nextCursor: string | null;
  /**
   * The log position this page was read at. Keep the FIRST page's: follow `/v2/events/changes` from
   * it with the same `region` and filters.
   */
  since: string;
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
  /**
   * `eventIds` calls: the ids asked for that the register has no row for here, or that are outside
   * your account's scope (and a merged id's survivor outside it); [] otherwise.
   */
  unknownIds: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const eventStateMetaProperties: s.Shape<EventStateMeta> = {
  feedType: s.defaulted(s.literal("events_state"), "events_state"),
  region: s.string(),
  oddsFormat: s.defaulted(s.literal("decimal"), "decimal"),
  processedAt: s.string(),
  count: s.int(),
  version: s.string(),
  nextCursor: s.nullable(s.string()),
  since: s.string(),
  asOf: asOfSchema,
  stale: s.boolean(),
  lagS: s.int(),
  verdictsHeld: s.boolean(),
  unknownIds: s.array(s.string()),
  _keysMap: {
    feedType: "feed_type",
    oddsFormat: "odds_format",
    processedAt: "processed_at",
    nextCursor: "next_cursor",
    asOf: "as_of",
    lagS: "lag_s",
    verdictsHeld: "verdicts_held",
    unknownIds: "unknown_ids",
  },
};

export const eventStateMetaInternalSchema: Schema<EventStateMeta> = s.object<EventStateMeta>(
  eventStateMetaProperties,
  { additionalProperties: s.json() },
);

export const eventStateMetaSchema: Schema<EventStateMeta> = s.lazySchema(() =>
  s.object<EventStateMeta>(
    {
      ...eventStateMetaProperties,
      since: s.string().check(s.pattern("^[0-9a-f]{8}\\.[0-9]+$")),
    },
    { additionalProperties: s.json() },
  ),
);
