import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { products1Schema, type Products1 } from "./products1.js";

export type Status2 = {
  region: string;
  /** ISO-8601 UTC, whole seconds. */
  generatedAt: string;
  /** The products served in the region, in canonical order. */
  products: Record<string, Products1>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const status2Schema: Schema<Status2> = s.object<Status2>(
  {
    region: s.string(),
    generatedAt: s.string(),
    products: s.record(
      s.string(),
      s.lazy(() => products1Schema),
    ),
    _keysMap: {
      generatedAt: "generated_at",
    },
  },
  { additionalProperties: s.json() },
);
