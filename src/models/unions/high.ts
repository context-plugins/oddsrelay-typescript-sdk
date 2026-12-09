import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** The highest price on its kick-off day (UTC) up to kick-off. */
export type High = unknown;

export const highSchema: Schema<High> = s.of<High>(s.union([s.int(), s.float64(), s.unknown()]));
