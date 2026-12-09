import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Historical odds' prices in tokens, present only where they are sold. */
export type HistoricalPrices = {
  /** A snapshot page with events (`GET /v2/historical/odds/raw`). */
  snapshot: number;
  /** An event-history page with rows (`GET /v2/historical/events/{id}/odds`). */
  event: number;
  /** A closing-lines page with events (`GET /v2/historical/closing`). */
  closing: number;
  /**
   * A file download, per started 1,000,000 bytes of its size (`GET
   * /v2/historical/files/{tier}/{sport}/{file}`).
   */
  filePerMb: number;
  /**
   * N: closing lines from the last N complete UTC days before the archive's newest day cost 0 on
   * the closing route (0: off).
   */
  freeClosingDays: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const historicalPricesProperties: s.Shape<HistoricalPrices> = {
  snapshot: s.int(),
  event: s.int(),
  closing: s.int(),
  filePerMb: s.int(),
  freeClosingDays: s.int(),
  _keysMap: {
    filePerMb: "file_per_mb",
    freeClosingDays: "free_closing_days",
  },
};

export const historicalPricesInternalSchema: Schema<HistoricalPrices> = s.object<HistoricalPrices>(
  historicalPricesProperties,
  { additionalProperties: s.json() },
);

export const historicalPricesSchema: Schema<HistoricalPrices> = s.lazySchema(() =>
  s.object<HistoricalPrices>(
    {
      ...historicalPricesProperties,
      snapshot: s.int().check(s.gte(1)),
      event: s.int().check(s.gte(1)),
      closing: s.int().check(s.gte(1)),
      filePerMb: s.int().check(s.gte(1)),
      freeClosingDays: s.int().check(s.gte(0)),
    },
    { additionalProperties: s.json() },
  ),
);
