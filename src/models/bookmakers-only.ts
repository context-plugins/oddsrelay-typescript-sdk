import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const BookmakersOnly = {
  True: "true",
  False: "false",
} as const;
export type BookmakersOnly = (typeof BookmakersOnly)[keyof typeof BookmakersOnly] | (string & {});

export const bookmakersOnlySchema: EnumSchema<BookmakersOnly> = s.enumOf<BookmakersOnly>(BookmakersOnly);
