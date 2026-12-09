import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** The lowest price on its kick-off day (UTC) up to kick-off. */
export type Low = unknown;

export const lowSchema: Schema<Low> = s.of<Low>(s.union([s.int(), s.float64(), s.unknown()]));
