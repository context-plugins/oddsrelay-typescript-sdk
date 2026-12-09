import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type ClosePrice = unknown;

export const closePriceSchema: Schema<ClosePrice> = s.of<ClosePrice>(
  s.union([s.int(), s.float64(), s.unknown()]),
);
