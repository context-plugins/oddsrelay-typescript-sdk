import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** `true`: exchanges only. `true` or `false`, else 400. */
export const BookmakersOnlyGetRawBoard = {
  True: "true",
  False: "false",
} as const;
export type BookmakersOnlyGetRawBoard =
  | (typeof BookmakersOnlyGetRawBoard)[keyof typeof BookmakersOnlyGetRawBoard]
  | (string & {});

export const bookmakersOnlyGetRawBoardSchema: EnumSchema<BookmakersOnlyGetRawBoard> =
  s.enumOf<BookmakersOnlyGetRawBoard>(BookmakersOnlyGetRawBoard);
