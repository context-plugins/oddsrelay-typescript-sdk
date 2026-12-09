import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FeeModel2 = {
  /** @default "commission_on_net_winnings" */
  type?: "commission_on_net_winnings";
  rate: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const feeModel2Properties: s.Shape<FeeModel2> = {
  type: s.defaulted(s.literal("commission_on_net_winnings"), "commission_on_net_winnings"),
  rate: s.float64(),
};

export const feeModel2InternalSchema: Schema<FeeModel2> = s.object<FeeModel2>(feeModel2Properties, {
  additionalProperties: s.json(),
});

export const feeModel2Schema: Schema<FeeModel2> = s.lazySchema(() =>
  s.object<FeeModel2>(
    {
      ...feeModel2Properties,
      rate: s.float64().check(s.gte(0)),
    },
    { additionalProperties: s.json() },
  ),
);
