import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/**
 * When the register first saw the id: second-precision ISO-8601 UTC, or epoch seconds under
 * `dateFormat=unix`.
 */
export type FirstSeen = string | number;

export const firstSeenSchema: Schema<FirstSeen> = s.of<FirstSeen>(s.union([s.string(), s.int()]));
