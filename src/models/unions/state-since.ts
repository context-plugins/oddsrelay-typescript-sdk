import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/**
 * When the evidence for the current state happened (`listed`/`returned`: the sighting; `started`:
 * the in-play sighting or the kick-off plus K; `gone`: the last pre-match sighting; `merged`: the
 * identity build that merged it). Second-precision ISO-8601 UTC, or epoch seconds under
 * `dateFormat=unix`.
 */
export type StateSince = string | number;

export const stateSinceSchema: Schema<StateSince> = s.of<StateSince>(s.union([s.string(), s.int()]));
