import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** `kickoff` changes only: the kick-off before the change. */
export type FromCommenceTime = unknown;

export const fromCommenceTimeSchema: Schema<FromCommenceTime> = s.of<FromCommenceTime>(
  s.union([s.string(), s.int(), s.unknown()]),
);
