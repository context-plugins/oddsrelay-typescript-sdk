import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type OpenLayPrice = unknown;

export const openLayPriceSchema: Schema<OpenLayPrice> = s.of<OpenLayPrice>(
  s.union([s.int(), s.float64(), s.unknown()]),
);
