import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * `true`: bookmakers alone, no exchange — the answer this route gave before exchanges were added.
 * Default `false` (bookmakers and exchanges; BETDAQ never). `true` or `false`, else 400; `true`
 * beside `exchanges` or `exchangesOnly=true` is 400.
 */
export const BookmakersOnlyVariantByvjxx = {
  True: "true",
  False: "false",
} as const;
export type BookmakersOnlyVariantByvjxx =
  | (typeof BookmakersOnlyVariantByvjxx)[keyof typeof BookmakersOnlyVariantByvjxx]
  | (string & {});

export const bookmakersOnlyVariantByvjxxSchema: EnumSchema<BookmakersOnlyVariantByvjxx> =
  s.enumOf<BookmakersOnlyVariantByvjxx>(BookmakersOnlyVariantByvjxx);
