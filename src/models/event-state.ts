import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stateSchema, type State } from "./state.js";
import {
  commenceTimeEventStateSchema,
  type CommenceTimeEventState,
} from "./unions/commence-time-event-state.js";
import { firstSeenSchema, type FirstSeen } from "./unions/first-seen.js";
import { stateSinceSchema, type StateSince } from "./unions/state-since.js";

/**
 * One event's state in the register: its fate, judged across every venue we read, and what
 * identifies it.
 */
export type EventState = {
  /** The event id, the same as on every route. */
  id: string;
  state: State;
  /**
   * Null on every row for now. Values may follow, such as `rescheduled`, `cancelled`, `abandoned`,
   * `unconfirmed`, `duplicate` and `replaced`: ignore a value you do not know.
   */
  reason: string | null;
  /**
   * When the evidence for the current state happened (`listed`/`returned`: the sighting; `started`:
   * the in-play sighting or the kick-off plus K; `gone`: the last pre-match sighting; `merged`: the
   * identity build that merged it). Second-precision ISO-8601 UTC, or epoch seconds under
   * `dateFormat=unix`.
   */
  stateSince: StateSince;
  /** `merged` only: the final surviving id (never itself merged); else null. */
  mergedInto: string | null;
  /** As on raw for this id. */
  sportKey: string | null;
  /** As on raw for this id. */
  sportTitle: string | null;
  /** As on raw for this id; null on races and where no competition is identified. */
  competitionKey: string | null;
  /** Null for races and teamless events. */
  homeTeam: string | null;
  /** Null for races and teamless events. */
  awayTeam: string | null;
  /** The course, races only; else null. */
  venue: string | null;
  /** Teamless non-race events only (an outright's name); else null. */
  eventName: string | null;
  /**
   * Raw's served kick-off for the id (races included): second-precision ISO-8601 UTC, or epoch
   * seconds under `dateFormat=unix`.
   */
  commenceTime: CommenceTimeEventState;
  /** Every id ever merged into this one, directly or through a chain, sorted; never its own id. */
  previousIds: string[];
  /**
   * The region codes whose venues listed it in the last 30 minutes, sorted; in region `uk` it is
   * always `["uk"]` once the event is listed (the 30 minutes apply to the other codes). Never hide
   * an event because a code left this list: an event belongs, for its whole life, to every region
   * whose reply lists it.
   */
  regions: string[];
  /**
   * When the register first saw the id: second-precision ISO-8601 UTC, or epoch seconds under
   * `dateFormat=unix`.
   */
  firstSeen: FirstSeen;
  /**
   * The seq of the last change written for this id in its lane (0 for a row recorded without one).
   * Keep it: a change with a higher seq replaces the row.
   */
  seq: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eventStateSchema: Schema<EventState> = s.object<EventState>(
  {
    id: s.string(),
    state: stateSchema,
    reason: s.nullable(s.string()),
    stateSince: stateSinceSchema,
    mergedInto: s.nullable(s.string()),
    sportKey: s.nullable(s.string()),
    sportTitle: s.nullable(s.string()),
    competitionKey: s.nullable(s.string()),
    homeTeam: s.nullable(s.string()),
    awayTeam: s.nullable(s.string()),
    venue: s.nullable(s.string()),
    eventName: s.nullable(s.string()),
    commenceTime: commenceTimeEventStateSchema,
    previousIds: s.array(s.string()),
    regions: s.array(s.string()),
    firstSeen: firstSeenSchema,
    seq: s.int(),
    _keysMap: {
      stateSince: "state_since",
      mergedInto: "merged_into",
      sportKey: "sport_key",
      sportTitle: "sport_title",
      competitionKey: "competition_key",
      homeTeam: "home_team",
      awayTeam: "away_team",
      eventName: "event_name",
      commenceTime: "commence_time",
      previousIds: "previous_ids",
      firstSeen: "first_seen",
    },
  },
  { additionalProperties: s.json() },
);
