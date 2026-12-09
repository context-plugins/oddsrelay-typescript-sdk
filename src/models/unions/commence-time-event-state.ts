import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/**
 * Raw's served kick-off for the id (races included): second-precision ISO-8601 UTC, or epoch
 * seconds under `dateFormat=unix`.
 */
export type CommenceTimeEventState = unknown;

export const commenceTimeEventStateSchema: Schema<CommenceTimeEventState> = s.of<CommenceTimeEventState>(
  s.union([s.string(), s.int(), s.unknown()]),
);
