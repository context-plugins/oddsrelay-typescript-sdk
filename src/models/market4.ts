import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Market4 = {
  H2H: "h2h",
  Totals: "totals",
  Btts: "btts",
  CorrectScore: "correct_score",
  DoubleChance: "double_chance",
  DrawNoBet: "draw_no_bet",
  HalfTimeFullTime: "half_time_full_time",
  Win: "win",
} as const;
export type Market4 = (typeof Market4)[keyof typeof Market4] | (string & {});

export const market4Schema: EnumSchema<Market4> = s.enumOf<Market4>(Market4);
