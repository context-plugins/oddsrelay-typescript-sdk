import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { closingOutcomeSchema, type ClosingOutcome } from "./closing-outcome.js";

export type Market1 = {
  key?: string;
  outcomes?: ClosingOutcome[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const market1Schema: Schema<Market1> = s.object<Market1>(
  {
    key: s.optional(s.string()),
    outcomes: s.optional(s.array(s.lazy(() => closingOutcomeSchema))),
  },
  { additionalProperties: s.json() },
);
