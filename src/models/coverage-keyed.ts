import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { productsSchema, type Products } from "./products.js";

/** The keyed view: your key's products the region serves. */
export type CoverageKeyed = {
  region: string;
  generatedAt: string;
  products: Record<string, Products>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const coverageKeyedSchema: Schema<CoverageKeyed> = s.object<CoverageKeyed>(
  {
    region: s.string(),
    generatedAt: s.string(),
    products: s.record(
      s.string(),
      s.lazy(() => productsSchema),
    ),
    _keysMap: {
      generatedAt: "generated_at",
    },
  },
  { additionalProperties: s.json() },
);
