import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { status3Schema, type Status3 } from "./status3.js";

export type Product = {
  /** Venue key, bookmakers then exchanges. */
  bookmaker: string;
  /** Sport key base. */
  sport: string;
  status: Status3;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const productSchema: Schema<Product> = s.object<Product>(
  {
    bookmaker: s.string(),
    sport: s.string(),
    status: status3Schema,
  },
  { additionalProperties: s.json() },
);
