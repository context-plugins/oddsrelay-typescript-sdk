import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Products1 = {
  Ok: "ok",
  Slow: "slow",
  Stale: "stale",
} as const;
export type Products1 = (typeof Products1)[keyof typeof Products1] | (string & {});

export const products1Schema: EnumSchema<Products1> = s.enumOf<Products1>(Products1);
