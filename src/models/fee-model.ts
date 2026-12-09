import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FeeModel = {
  /** @default "quadratic" */
  type?: "quadratic";
  takerCoef: number;
  makerCoef: number;
  multiplier: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const feeModelProperties: s.Shape<FeeModel> = {
  type: s.defaulted(s.literal("quadratic"), "quadratic"),
  takerCoef: s.float64(),
  makerCoef: s.float64(),
  multiplier: s.float64(),
  _keysMap: {
    takerCoef: "taker_coef",
    makerCoef: "maker_coef",
  },
};

export const feeModelInternalSchema: Schema<FeeModel> = s.object<FeeModel>(feeModelProperties, {
  additionalProperties: s.json(),
});

export const feeModelSchema: Schema<FeeModel> = s.lazySchema(() =>
  s.object<FeeModel>(
    {
      ...feeModelProperties,
      takerCoef: s.float64().check(s.gte(0)),
      makerCoef: s.float64().check(s.gte(0)),
      multiplier: s.float64().check(s.gte(0)),
    },
    { additionalProperties: s.json() },
  ),
);
