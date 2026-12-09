import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { bookmaker3Schema, type Bookmaker3 } from "./bookmaker3.js";
import { exchangeSchema, type Exchange } from "./exchange.js";

export type Products = {
  bookmakers: Bookmaker3[];
  exchanges: Exchange[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const productsSchema: Schema<Products> = s.object<Products>(
  {
    bookmakers: s.array(s.lazy(() => bookmaker3Schema)),
    exchanges: s.array(s.lazy(() => exchangeSchema)),
  },
  { additionalProperties: s.json() },
);
