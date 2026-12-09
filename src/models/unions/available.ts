import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type Available = unknown;

export const availableSchema: Schema<Available> = s.of<Available>(
  s.union([s.int(), s.float64(), s.unknown()]),
);
