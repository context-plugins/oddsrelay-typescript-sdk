import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { spotlightArbInternalSchema, spotlightArbSchema } from "../spotlight-arb.js";

/** Null when no set passes. */
export type Arb = unknown;

export const arbInternalSchema: Schema<Arb> = s.of<Arb>(
  s.union([s.lazy(() => spotlightArbInternalSchema), s.unknown()]),
);

export const arbSchema: Schema<Arb> = s.lazySchema(() =>
  s.of<Arb>(s.union([s.lazy(() => spotlightArbSchema), s.unknown()])),
);
