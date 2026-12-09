import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const FeedType = {
  HistoricalFiles: "historical_files",
} as const;
export type FeedType = (typeof FeedType)[keyof typeof FeedType] | (string & {});

export const feedTypeSchema: EnumSchema<FeedType> = s.enumOf<FeedType>(FeedType);
