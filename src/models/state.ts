import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * `scheduled`: not known to be over or withdrawn (it may have no prices right now: raw answers
 * that). `started`: pre-match is over (in play seen, or its kick-off plus K reached with no venue
 * listing it pre-match); not a claim it was played, and it returns to `scheduled` (`returned`) if
 * venues list it pre-match again. `gone`: withdrawn before kick-off by every venue that listed it,
 * confirmed; not issued yet (the changelog dates its start). `merged`: a duplicate of
 * `merged_into`, always the final survivor; it can be undone (`unmerged`).
 */
export const State = {
  Scheduled: "scheduled",
  Started: "started",
  Gone: "gone",
  Merged: "merged",
} as const;
export type State = (typeof State)[keyof typeof State] | (string & {});

export const stateSchema: EnumSchema<State> = s.enumOf<State>(State);
