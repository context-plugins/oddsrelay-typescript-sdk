import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Stable machine code; branch on this, never on `message`. */
export const Code71 = {
  NotFound: "not_found",
  UnknownType: "unknown_type",
  UnknownRegion: "unknown_region",
  UnknownEvent: "unknown_event",
  NoHistory: "no_history",
} as const;
export type Code71 = (typeof Code71)[keyof typeof Code71] | (string & {});

export const code71Schema: EnumSchema<Code71> = s.enumOf<Code71>(Code71);
