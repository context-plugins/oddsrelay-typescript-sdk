import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * What the region's rows are: `matched` back-vs-lay, `dutching` back-only dutching, `raw` the raw
 * board alone (a region that serves raw only).
 */
export const CoverageModel1 = {
  Matched: "matched",
  Dutching: "dutching",
  Raw: "raw",
} as const;
export type CoverageModel1 = (typeof CoverageModel1)[keyof typeof CoverageModel1] | (string & {});

export const coverageModel1Schema: EnumSchema<CoverageModel1> = s.enumOf<CoverageModel1>(CoverageModel1);
