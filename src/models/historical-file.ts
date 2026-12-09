import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tierSchema, type Tier } from "./tier.js";

export type HistoricalFile = {
  name: string;
  tier: Tier;
  sport: string;
  day: string;
  /** Bytes served: the gzip CSV as stored. */
  size: number;
  /**
   * Where to download it. An international region's listing names its region in the url
   * (`?region=<code>`), so following it reads that region's file.
   */
  url: string;
  /**
   * Tokens to download it: /v2/pricing `regions.uk.historical.file_per_mb` per started 1,000,000
   * bytes of `size` (an international region: its own `regions.<code>.historical.file_per_mb`).
   */
  cost: number;
  /**
   * `true`: the file holds bookmakers alone (no exchange row), as every file does while exchange
   * history is switched off (each is then served cut to bookmakers). `false`: the file holds an
   * exchange's rows (BETDAQ never; an international region's, `ca`'s STX).
   */
  bookmakersOnly: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const historicalFileSchema: Schema<HistoricalFile> = s.object<HistoricalFile>(
  {
    name: s.string(),
    tier: tierSchema,
    sport: s.string(),
    day: s.dateOnly(),
    size: s.int(),
    url: s.string(),
    cost: s.int(),
    bookmakersOnly: s.boolean(),
    _keysMap: {
      bookmakersOnly: "bookmakers_only",
    },
  },
  { additionalProperties: s.json() },
);
