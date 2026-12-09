import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/**
 * The publish instant of the last raw board version the register has applied (its
 * `X-OddsRelay-Version` in ms): second-precision ISO-8601 UTC, or epoch seconds under
 * `dateFormat=unix`.
 */
export type AsOf = string | number;

export const asOfSchema: Schema<AsOf> = s.of<AsOf>(s.union([s.string(), s.int()]));
