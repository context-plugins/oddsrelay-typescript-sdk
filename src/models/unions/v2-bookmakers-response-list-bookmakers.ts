import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { v2BookmakersResponseSchema, type V2BookmakersResponse } from "../v2-bookmakers-response.js";
import { venueSchema, type Venue } from "../venue.js";

export type V2BookmakersResponseListBookmakers = V2BookmakersResponse | Venue[];

export const v2BookmakersResponseListBookmakersSchema: Schema<V2BookmakersResponseListBookmakers> =
  s.of<V2BookmakersResponseListBookmakers>(
    s.union([s.lazy(() => v2BookmakersResponseSchema), s.array(s.lazy(() => venueSchema))]),
  );
