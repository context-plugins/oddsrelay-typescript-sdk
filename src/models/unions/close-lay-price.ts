import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type CloseLayPrice = unknown;

export const closeLayPriceSchema: Schema<CloseLayPrice> = s.of<CloseLayPrice>(
  s.union([s.int(), s.float64(), s.unknown()]),
);
