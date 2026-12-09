import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { oddsFormatSchema, type OddsFormat } from "./odds-format.js";

/** `/v2/odds/raw`'s meta as it was at `timestamp`, plus the four historical fields. */
export type HistoricalRawMeta = {
  /** @default "raw" */
  feedType?: "raw";
  region: string;
  oddsFormat: OddsFormat;
  /** = `timestamp`. */
  processedAt: string;
  count: number;
  version: string;
  nextCursor: string | null;
  /** Events matching the query at that instant. */
  total: number;
  /** `timestamp` in epoch ms: the `X-OddsRelay-Version` /v2/odds/raw served at that instant. */
  boardVersion: number;
  /** @default true */
  historical?: true;
  /** The board version served: the latest at or before `date`. */
  timestamp: string;
  /** The version before it. */
  previousTimestamp: Date | null;
  /**
   * The next instant the board changed after `date` (a version, or where a recording gap began);
   * null at the archive's end.
   */
  nextTimestamp: Date | null;
  /** false inside a recording gap: only the events re-recorded since it are present. */
  complete: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const historicalRawMetaSchema: Schema<HistoricalRawMeta> = s.object<HistoricalRawMeta>(
  {
    feedType: s.defaulted(s.literal("raw"), "raw"),
    region: s.string(),
    oddsFormat: oddsFormatSchema,
    processedAt: s.string(),
    count: s.int(),
    version: s.string(),
    nextCursor: s.nullable(s.string()),
    total: s.int(),
    boardVersion: s.int(),
    historical: s.defaulted(s.literal(true), true),
    timestamp: s.string(),
    previousTimestamp: s.nullable(s.dateTime()),
    nextTimestamp: s.nullable(s.dateTime()),
    complete: s.boolean(),
    _keysMap: {
      feedType: "feed_type",
      oddsFormat: "odds_format",
      processedAt: "processed_at",
      nextCursor: "next_cursor",
      boardVersion: "board_version",
      previousTimestamp: "previous_timestamp",
      nextTimestamp: "next_timestamp",
    },
  },
  { additionalProperties: s.json() },
);
