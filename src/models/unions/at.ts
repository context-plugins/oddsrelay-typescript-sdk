import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/**
 * The raw board publish instant at which the change was written: second-precision ISO-8601 UTC, or
 * epoch seconds under `dateFormat=unix`. When the evidence happened is `event.state_since`.
 */
export type At = string | number;

export const atSchema: Schema<At> = s.of<At>(s.union([s.string(), s.int()]));
