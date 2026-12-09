import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FeeModel1 = {
  /** @default "live_only" */
  type?: "live_only";
  coef: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const feeModel1Properties: s.Shape<FeeModel1> = {
  type: s.defaulted(s.literal("live_only"), "live_only"),
  coef: s.float64(),
};

export const feeModel1InternalSchema: Schema<FeeModel1> = s.object<FeeModel1>(feeModel1Properties, {
  additionalProperties: s.json(),
});

export const feeModel1Schema: Schema<FeeModel1> = s.lazySchema(() =>
  s.object<FeeModel1>(
    {
      ...feeModel1Properties,
      coef: s.float64().check(s.gte(0)),
    },
    { additionalProperties: s.json() },
  ),
);
