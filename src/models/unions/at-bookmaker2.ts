import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** When the board dropped it: ISO-8601 UTC, or epoch seconds under `dateFormat=unix`. */
export type AtBookmaker2 = string | number;

export const atBookmaker2Schema: Schema<AtBookmaker2> = s.of<AtBookmaker2>(s.union([s.string(), s.int()]));
