import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * `removed`: the event left the board. `in_play`: it is in play and on the live partition
 * (`inPlay=only`); a call with `inPlay=include` does not list it. `merged`: found to be the same
 * fixture as `merged_into`, which now carries it (and lists this id in `previous_ids`).
 */
export const Reason2 = {
  Removed: "removed",
  InPlay: "in_play",
  Merged: "merged",
} as const;
export type Reason2 = (typeof Reason2)[keyof typeof Reason2] | (string & {});

export const reason2Schema: EnumSchema<Reason2> = s.enumOf<Reason2>(Reason2);
