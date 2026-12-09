import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Back1 = {
  bookmaker: string;
  price: number;
  /**
   * This venue's page for the event, as the board carries it: https only, left out where the board
   * has none.
   */
  link?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const back1Properties: s.Shape<Back1> = {
  bookmaker: s.string(),
  price: s.float64(),
  link: s.optional(s.string()),
};

export const back1InternalSchema: Schema<Back1> = s.object<Back1>(back1Properties, {
  additionalProperties: s.json(),
});

export const back1Schema: Schema<Back1> = s.lazySchema(() =>
  s.object<Back1>(
    {
      ...back1Properties,
      link: s.optional(s.string().check(s.pattern("^https://"))),
    },
    { additionalProperties: s.json() },
  ),
);
