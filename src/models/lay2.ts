import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Lay2 = {
  exchange: string;
  price: number;
  available: number;
  /**
   * This venue's page for the event, as the board carries it: https only, left out where the board
   * has none.
   */
  link?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const lay2Properties: s.Shape<Lay2> = {
  exchange: s.string(),
  price: s.float64(),
  available: s.float64(),
  link: s.optional(s.string()),
};

export const lay2InternalSchema: Schema<Lay2> = s.object<Lay2>(lay2Properties, {
  additionalProperties: s.json(),
});

export const lay2Schema: Schema<Lay2> = s.lazySchema(() =>
  s.object<Lay2>(
    {
      ...lay2Properties,
      link: s.optional(s.string().check(s.pattern("^https://"))),
    },
    { additionalProperties: s.json() },
  ),
);
