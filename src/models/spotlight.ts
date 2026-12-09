import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { spotlightPairInternalSchema, spotlightPairSchema, type SpotlightPair } from "./spotlight-pair.js";
import { arbInternalSchema, arbSchema, type Arb } from "./unions/arb.js";

export type Spotlight = {
  region: string;
  /**
   * ISO-8601 UTC, whole seconds: the older board's `processed_at`, or the reply's own time when no
   * board is held.
   */
  generatedAt: string;
  /** Null when no set passes. */
  arb: Arb;
  pairs: SpotlightPair[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const spotlightProperties: s.Shape<Spotlight> = {
  region: s.string(),
  generatedAt: s.string(),
  arb: arbInternalSchema,
  pairs: s.array(s.lazy(() => spotlightPairInternalSchema)),
  _keysMap: {
    generatedAt: "generated_at",
  },
};

export const spotlightInternalSchema: Schema<Spotlight> = s.object<Spotlight>(spotlightProperties, {
  additionalProperties: s.json(),
});

export const spotlightSchema: Schema<Spotlight> = s.lazySchema(() =>
  s.object<Spotlight>(
    {
      ...spotlightProperties,
      arb: arbSchema,
      pairs: s.array(s.lazy(() => spotlightPairSchema)).check(s.maxLength(5)),
    },
    { additionalProperties: s.json() },
  ),
);
