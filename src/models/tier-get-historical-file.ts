import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** `closing`, `60s` and `changes` nightly; `5s` and `1s` where cut by arrangement. */
export const TierGetHistoricalFile = {
  Closing: "closing",
  _60S: "60s",
  _5S: "5s",
  _1S: "1s",
  Changes: "changes",
} as const;
export type TierGetHistoricalFile =
  | (typeof TierGetHistoricalFile)[keyof typeof TierGetHistoricalFile]
  | (string & {});

export const tierGetHistoricalFileSchema: EnumSchema<TierGetHistoricalFile> =
  s.enumOf<TierGetHistoricalFile>(TierGetHistoricalFile);
