import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * `degraded` when a board is past the age bound (`stale_boards`) or cannot be served
 * (`missing_boards`). Still HTTP 200.
 */
export const Status21 = {
  Ok: "ok",
  Degraded: "degraded",
} as const;
export type Status21 = (typeof Status21)[keyof typeof Status21] | (string & {});

export const status21Schema: EnumSchema<Status21> = s.enumOf<Status21>(Status21);
