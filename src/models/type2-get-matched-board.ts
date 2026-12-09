import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * A matched board: `standard`, `2up`, `dutching`, `each-way`, `extra-place` or `bog`. The aliases
 * `two-up`, `each_way` and `extra_place` are accepted and served as their canonical slug. Anything
 * else is 404 `unknown_type`.
 */
export const Type2GetMatchedBoard = {
  Standard: "standard",
  _2Up: "2up",
  Dutching: "dutching",
  EachWay: "each-way",
  ExtraPlace: "extra-place",
  Bog: "bog",
  TwoUp: "two-up",
  EachWay2: "each_way",
  ExtraPlace2: "extra_place",
} as const;
export type Type2GetMatchedBoard =
  | (typeof Type2GetMatchedBoard)[keyof typeof Type2GetMatchedBoard]
  | (string & {});

export const type2GetMatchedBoardSchema: EnumSchema<Type2GetMatchedBoard> =
  s.enumOf<Type2GetMatchedBoard>(Type2GetMatchedBoard);
