import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  eventStateMetaInternalSchema,
  eventStateMetaSchema,
  type EventStateMeta,
} from "./event-state-meta.js";
import { eventStateSchema, type EventState } from "./event-state.js";

export type V2EventsStateResponse = {
  meta: EventStateMeta;
  data: EventState[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const v2EventsStateResponseProperties: s.Shape<V2EventsStateResponse> = {
  meta: eventStateMetaInternalSchema,
  data: s.array(s.lazy(() => eventStateSchema)),
};

export const v2EventsStateResponseInternalSchema: Schema<V2EventsStateResponse> =
  s.object<V2EventsStateResponse>(v2EventsStateResponseProperties, { additionalProperties: s.json() });

export const v2EventsStateResponseSchema: Schema<V2EventsStateResponse> = s.lazySchema(() =>
  s.object<V2EventsStateResponse>(
    {
      ...v2EventsStateResponseProperties,
      meta: eventStateMetaSchema,
    },
    { additionalProperties: s.json() },
  ),
);
