import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { feedTypeSchema, type FeedType } from "./feed-type.js";

export type Meta1 = {
  feedType?: FeedType;
  count?: number;
  historical?: boolean;
  /**
   * `true` only when every listed file's `bookmakers_only` is (an empty listing: whether exchange
   * history is switched off).
   */
  bookmakersOnly?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const meta1Schema: Schema<Meta1> = s.object<Meta1>(
  {
    feedType: s.optional(s.lazy(() => feedTypeSchema)),
    count: s.optional(s.int()),
    historical: s.optional(s.boolean()),
    bookmakersOnly: s.optional(s.boolean()),
    _keysMap: {
      feedType: "feed_type",
      bookmakersOnly: "bookmakers_only",
    },
  },
  { additionalProperties: s.json() },
);
