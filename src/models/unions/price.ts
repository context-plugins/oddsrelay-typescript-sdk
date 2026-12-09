import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type Price = unknown;

export const priceSchema: Schema<Price> = s.of<Price>(s.union([s.int(), s.float64(), s.unknown()]));
