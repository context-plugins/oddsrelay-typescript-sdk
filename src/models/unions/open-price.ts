import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type OpenPrice = unknown;

export const openPriceSchema: Schema<OpenPrice> = s.of<OpenPrice>(
  s.union([s.int(), s.float64(), s.unknown()]),
);
