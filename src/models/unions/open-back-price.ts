import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type OpenBackPrice = unknown;

export const openBackPriceSchema: Schema<OpenBackPrice> = s.of<OpenBackPrice>(
  s.union([s.int(), s.float64(), s.unknown()]),
);
