import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { eventChangeSchema, type EventChange } from "./event-change.js";
import {
  eventChangesMetaInternalSchema,
  eventChangesMetaSchema,
  type EventChangesMeta,
} from "./event-changes-meta.js";

export type V2EventsChangesResponse = {
  meta: EventChangesMeta;
  data: EventChange[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const v2EventsChangesResponseProperties: s.Shape<V2EventsChangesResponse> = {
  meta: eventChangesMetaInternalSchema,
  data: s.array(s.lazy(() => eventChangeSchema)),
};

export const v2EventsChangesResponseInternalSchema: Schema<V2EventsChangesResponse> =
  s.object<V2EventsChangesResponse>(v2EventsChangesResponseProperties, { additionalProperties: s.json() });

export const v2EventsChangesResponseSchema: Schema<V2EventsChangesResponse> = s.lazySchema(() =>
  s.object<V2EventsChangesResponse>(
    {
      ...v2EventsChangesResponseProperties,
      meta: eventChangesMetaSchema,
    },
    { additionalProperties: s.json() },
  ),
);
