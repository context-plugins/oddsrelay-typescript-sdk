import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * `closing`, `60s`, `5s`, `1s` or `changes`; none = every tier. `closing`, `60s` and `changes` are
 * cut nightly; `5s` and `1s` by arrangement, listed only where a file exists.
 */
export const TierListHistoricalFiles = {
  Closing: "closing",
  _60S: "60s",
  _5S: "5s",
  _1S: "1s",
  Changes: "changes",
} as const;
export type TierListHistoricalFiles =
  | (typeof TierListHistoricalFiles)[keyof typeof TierListHistoricalFiles]
  | (string & {});

export const tierListHistoricalFilesSchema: EnumSchema<TierListHistoricalFiles> =
  s.enumOf<TierListHistoricalFiles>(TierListHistoricalFiles);
