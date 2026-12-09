import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { eventSchema, type Event } from "../event.js";
import { v2EventsResponseSchema, type V2EventsResponse } from "../v2-events-response.js";

export type V2EventsResponseListEvents = V2EventsResponse | Event[];

export const v2EventsResponseListEventsSchema: Schema<V2EventsResponseListEvents> =
  s.of<V2EventsResponseListEvents>(
    s.union([s.lazy(() => v2EventsResponseSchema), s.array(s.lazy(() => eventSchema))]),
  );
