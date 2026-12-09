import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { feeModelInternalSchema, feeModelSchema, type FeeModel } from "../fee-model.js";
import { feeModel1InternalSchema, feeModel1Schema, type FeeModel1 } from "../fee-model1.js";
import { feeModel2InternalSchema, feeModel2Schema, type FeeModel2 } from "../fee-model2.js";

/**
 * A prediction market's fee formula. Prices are gross (the venue's own); apply this to compute what
 * a taker receives. `quadratic`: fee = coefficient x contracts x price x (1 - price), `taker_coef`
 * for a taker, `maker_coef` for a maker, times `multiplier`. `live_only`: `coef` charged only once
 * the event is live, none before. `commission_on_net_winnings`: `rate` of net winnings.
 */
export type FeeModel3 = FeeModel | FeeModel1 | FeeModel2;

export const feeModel3InternalSchema: Schema<FeeModel3> = s.of<FeeModel3>(
  s.union([
    s.lazy(() => feeModelInternalSchema),
    s.lazy(() => feeModel1InternalSchema),
    s.lazy(() => feeModel2InternalSchema),
  ]),
);

export const feeModel3Schema: Schema<FeeModel3> = s.lazySchema(() =>
  s.of<FeeModel3>(
    s.union([s.lazy(() => feeModelSchema), s.lazy(() => feeModel1Schema), s.lazy(() => feeModel2Schema)]),
  ),
);
