import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type OpenAvailable = unknown;

export const openAvailableSchema: Schema<OpenAvailable> = s.of<OpenAvailable>(
  s.union([s.int(), s.float64(), s.unknown()]),
);
