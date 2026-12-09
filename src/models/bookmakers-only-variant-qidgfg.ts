import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * `true`: each venue's `link` (its primary event page; left out when it has none). Default `false`.
 * `true` or `false`, else 400.
 */
export const BookmakersOnlyVariantQidgfg = {
  True: "true",
  False: "false",
} as const;
export type BookmakersOnlyVariantQidgfg =
  | (typeof BookmakersOnlyVariantQidgfg)[keyof typeof BookmakersOnlyVariantQidgfg]
  | (string & {});

export const bookmakersOnlyVariantQidgfgSchema: EnumSchema<BookmakersOnlyVariantQidgfg> =
  s.enumOf<BookmakersOnlyVariantQidgfg>(BookmakersOnlyVariantQidgfg);
