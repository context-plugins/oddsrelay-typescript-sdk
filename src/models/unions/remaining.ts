import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type Remaining = unknown;

export const remainingSchema: Schema<Remaining> = s.of<Remaining>(
  s.union([s.string(), s.int(), s.unknown()]),
);
