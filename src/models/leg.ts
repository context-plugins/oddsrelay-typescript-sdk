import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Leg = {
  outcome: string;
  /** A `/v2/bookmakers` key. */
  bookmaker: string;
  /** Decimal. */
  price: number;
  /**
   * This venue's page for the event, as the board carries it: https only, left out where the board
   * has none.
   */
  link?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const legProperties: s.Shape<Leg> = {
  outcome: s.string(),
  bookmaker: s.string(),
  price: s.float64(),
  link: s.optional(s.string()),
};

export const legInternalSchema: Schema<Leg> = s.object<Leg>(legProperties, {
  additionalProperties: s.json(),
});

export const legSchema: Schema<Leg> = s.lazySchema(() =>
  s.object<Leg>(
    {
      ...legProperties,
      link: s.optional(s.string().check(s.pattern("^https://"))),
    },
    { additionalProperties: s.json() },
  ),
);
