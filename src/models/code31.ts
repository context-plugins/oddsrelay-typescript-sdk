import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Stable machine code; branch on this, never on `message`. */
export const Code31 = {
  NotFound: "not_found",
  UnknownType: "unknown_type",
  UnknownRegion: "unknown_region",
  UnknownEvent: "unknown_event",
} as const;
export type Code31 = (typeof Code31)[keyof typeof Code31] | (string & {});

export const code31Schema: EnumSchema<Code31> = s.enumOf<Code31>(Code31);
