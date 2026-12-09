import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sportsSchema, type Sports } from "./sports.js";

export type Bookmaker3 = {
  key: string;
  name: string;
  sports: Record<string, Sports>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bookmaker3Schema: Schema<Bookmaker3> = s.object<Bookmaker3>(
  {
    key: s.string(),
    name: s.string(),
    sports: s.record(
      s.string(),
      s.lazy(() => sportsSchema),
    ),
  },
  { additionalProperties: s.json() },
);
