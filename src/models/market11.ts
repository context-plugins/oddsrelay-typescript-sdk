import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { matchedOutcomeSchema, type MatchedOutcome } from "./matched-outcome.js";

export type Market11 = {
  key: string;
  outcomes: MatchedOutcome[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const market11Schema: Schema<Market11> = s.object<Market11>(
  {
    key: s.string(),
    outcomes: s.array(s.lazy(() => matchedOutcomeSchema)),
  },
  { additionalProperties: s.json() },
);
