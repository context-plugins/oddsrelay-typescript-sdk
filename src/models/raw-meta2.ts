import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { oddsFormatSchema, type OddsFormat } from "./odds-format.js";
import { removedRawMeta2Schema, type RemovedRawMeta2 } from "./removed-raw-meta2.js";
import { processedAtSchema, type ProcessedAt } from "./unions/processed-at.js";
import { removedSinceSchema, type RemovedSince } from "./unions/removed-since.js";

export type RawMeta2 = {
  /** @default "raw" */
  feedType?: "raw";
  /**
   * The region read; on a list call (`region=us,global`) the listed codes, sorted and joined by
   * commas (`global,us`).
   */
  region: string;
  oddsFormat: OddsFormat;
  /** ISO-8601 UTC, or epoch seconds under `dateFormat=unix`. */
  processedAt: ProcessedAt;
  /** Events on this page. */
  count: number;
  version: string;
  nextCursor: string | null;
  /** Events matching the query, all pages. */
  total: number;
  /** The page's `X-OddsRelay-Version`. */
  boardVersion: number | null;
  /**
   * A list call only (`region=us,global`): the codes read, sorted. Absent on a one-code call, whose
   * reply is unchanged.
   */
  regions?: string[];
  /**
   * `updatedSince` calls only, on the first page (envelope): the instant from which `removed` is
   * complete — your `updatedSince`, or a later instant when the log does not reach back that far
   * (removals are kept 30 minutes, and from our raw service's last start). When it is later than
   * your `updatedSince`, something may have left the board unseen: walk the board once without
   * `updatedSince`. Epoch seconds under `dateFormat=unix`, like every time on the page.
   */
  removedSince?: RemovedSince;
  removed?: RemovedRawMeta2;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rawMeta2Schema: Schema<RawMeta2> = s.object<RawMeta2>(
  {
    feedType: s.defaulted(s.literal("raw"), "raw"),
    region: s.string(),
    oddsFormat: oddsFormatSchema,
    processedAt: processedAtSchema,
    count: s.int(),
    version: s.string(),
    nextCursor: s.nullable(s.string()),
    total: s.int(),
    boardVersion: s.nullable(s.int()),
    regions: s.optional(s.array(s.string())),
    removedSince: s.optional(s.lazy(() => removedSinceSchema)),
    removed: s.optional(s.lazy(() => removedRawMeta2Schema)),
    _keysMap: {
      feedType: "feed_type",
      oddsFormat: "odds_format",
      processedAt: "processed_at",
      nextCursor: "next_cursor",
      boardVersion: "board_version",
      removedSince: "removed_since",
    },
  },
  { additionalProperties: s.json() },
);
