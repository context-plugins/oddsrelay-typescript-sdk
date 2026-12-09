import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type CloseAvailable = unknown;

export const closeAvailableSchema: Schema<CloseAvailable> = s.of<CloseAvailable>(
  s.union([s.int(), s.float64(), s.unknown()]),
);
