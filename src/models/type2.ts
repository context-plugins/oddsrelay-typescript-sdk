import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Type2 = {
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
export type Type2 = (typeof Type2)[keyof typeof Type2] | (string & {});

export const type2Schema: EnumSchema<Type2> = s.enumOf<Type2>(Type2);
