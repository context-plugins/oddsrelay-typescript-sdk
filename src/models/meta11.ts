import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { feedType1Schema, type FeedType1 } from "./feed-type1.js";

export type Meta11 = {
  feedType?: FeedType1;
  region?: string;
  date?: string;
  count?: number;
  version?: string;
  nextCursor?: string | null;
  historical?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const meta11Schema: Schema<Meta11> = s.object<Meta11>(
  {
    feedType: s.optional(s.lazy(() => feedType1Schema)),
    region: s.optional(s.string()),
    date: s.optional(s.string()),
    count: s.optional(s.int()),
    version: s.optional(s.string()),
    nextCursor: s.optionalNullable(s.string()),
    historical: s.optional(s.boolean()),
    _keysMap: {
      feedType: "feed_type",
      nextCursor: "next_cursor",
    },
  },
  { additionalProperties: s.json() },
);
