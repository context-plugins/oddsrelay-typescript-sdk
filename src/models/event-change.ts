import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { eventEventChangeSchema, type EventEventChange } from "./event-event-change.js";
import { atSchema, type At } from "./unions/at.js";
import { fromCommenceTimeSchema, type FromCommenceTime } from "./unions/from-commence-time.js";

/**
 * One change in the lane's ordered log. Apply it by replacing your row for `event.id` with `event`
 * whenever its `seq` is above your row's, whatever `change` says.
 */
export type EventChange = {
  /** The change's position in its lane's log, dense and increasing. */
  seq: number;
  /**
   * The raw board publish instant at which the change was written: second-precision ISO-8601 UTC,
   * or epoch seconds under `dateFormat=unix`. When the evidence happened is `event.state_since`.
   */
  at: At;
  /**
   * What changed: `listed` (first seen; `scheduled`, or `started` when first seen in play),
   * `kickoff` (a new kick-off held 60 s; `from_commence_time` is the old one), `descriptors` (a
   * public field moved; `from_descriptors` holds the old values), `started`, `gone`, `returned`
   * (back to `scheduled`), `merged`, `unmerged` (a merge undone: the id is its own fixture again),
   * `split` (`split_to` or `split_from`), `regions` (`regions_added`, `regions_removed`). More
   * values may follow: apply a change you do not know exactly like one you do.
   */
  change: string;
  /** `at` in epoch milliseconds, whatever `dateFormat` says. */
  boardVersion: number;
  /** `kickoff` changes only: the kick-off before the change. */
  fromCommenceTime?: FromCommenceTime;
  /** `descriptors` changes only: the previous values of the fields that changed, by name. */
  fromDescriptors?: Record<string, unknown>;
  /** `split` changes only, on the old id: the separate fixture split off it. */
  splitTo?: string;
  /** `split` changes only, on the new id: the id it was split from. */
  splitFrom?: string;
  /** `regions` changes only: the codes that joined `regions`. */
  regionsAdded?: string[];
  /** `regions` changes only: the codes that left `regions`. */
  regionsRemoved?: string[];
  event: EventEventChange;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eventChangeSchema: Schema<EventChange> = s.object<EventChange>(
  {
    seq: s.int(),
    at: atSchema,
    change: s.string(),
    boardVersion: s.int(),
    fromCommenceTime: s.optional(s.lazy(() => fromCommenceTimeSchema)),
    fromDescriptors: s.optional(s.record(s.string(), s.unknown())),
    splitTo: s.optional(s.string()),
    splitFrom: s.optional(s.string()),
    regionsAdded: s.optional(s.array(s.string())),
    regionsRemoved: s.optional(s.array(s.string())),
    event: eventEventChangeSchema,
    _keysMap: {
      boardVersion: "board_version",
      fromCommenceTime: "from_commence_time",
      fromDescriptors: "from_descriptors",
      splitTo: "split_to",
      splitFrom: "split_from",
      regionsAdded: "regions_added",
      regionsRemoved: "regions_removed",
    },
  },
  { additionalProperties: s.json() },
);
