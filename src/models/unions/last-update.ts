import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/**
 * The newest `last_update` of the venue's markets, or later: it also moves when one of its markets
 * is withdrawn, and never goes backwards while the venue stays.
 */
export type LastUpdate = unknown;

export const lastUpdateSchema: Schema<LastUpdate> = s.of<LastUpdate>(
  s.union([s.string(), s.int(), s.unknown()]),
);
