import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Stable machine code; branch on this, never on `message`. */
export const Code5 = {
  TooManyRequests: "too_many_requests",
  TooManyFromAddress: "too_many_from_address",
  TooManyDownloads: "too_many_downloads",
} as const;
export type Code5 = (typeof Code5)[keyof typeof Code5] | (string & {});

export const code5Schema: EnumSchema<Code5> = s.enumOf<Code5>(Code5);
