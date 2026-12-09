import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type CloseBackPrice = unknown;

export const closeBackPriceSchema: Schema<CloseBackPrice> = s.of<CloseBackPrice>(
  s.union([s.int(), s.float64(), s.unknown()]),
);
