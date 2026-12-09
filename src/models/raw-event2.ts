import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { bookmakerSchema, type Bookmaker } from "./bookmaker.js";
import { commenceTimeEvent2Schema, type CommenceTimeEvent2 } from "./unions/commence-time-event2.js";

export type RawEvent2 = {
  /**
   * The event's id: opaque, one per fixture, the same on every route, and never changed once
   * served, whatever its exchanges, spellings or kick-off do next. An id found to name the same
   * fixture as one served earlier is merged into it and listed in that event's `previous_ids`.
   */
  id: string;
  clusterId: string | null;
  /**
   * The sport, and the league its venues file the event under (`soccer_premier_league`; a horse
   * race `horse_racing`). An event keeps the `sport_key` and `sport_title` it was first served with
   * for as long as it is served (one that had no league may gain one once); filter a competition by
   * `competition_key`. An event whose venues name no competition is served under its sport's
   * catch-all key, the sport's name twice (`golf_golf`, `tennis_tennis`,
   * `greyhound_racing_greyhound_racing`); horse racing is `horse_racing`.
   */
  sportKey: string;
  sportTitle: string;
  /**
   * The event's COMPETITION: one key per competition, the same on every route that serves the
   * event, built from what its venues call it (`sports=<this key>` returns the competition whole).
   * Shaped `<sport>_<name>`, so a sport base still prefixes it. Null when no venue's name for it
   * identifies one competition, and on every racing event. An event keeps the `competition_key` it
   * was first served with for as long as it is served (a null may become a key once; a key never
   * changes for the event), and a key is never renamed or reused.
   */
  competitionKey?: string | null;
  /**
   * The ids merged into this event: ids served for its fixture before they were found to be one
   * fixture with it. Often several for an event many bookmakers list; empty when none were; never
   * this event's own id. Each answers on `/v2/odds/event/{id}` and in `eventIds` as this event
   * while this event is on the board, and again if its fixture is listed again within 60 days.
   */
  previousIds?: string[];
  /**
   * The kick-off (UTC). It moves when the fixture is rescheduled: it follows the exchange where one
   * lists the event, else most bookmakers.
   */
  commenceTime: CommenceTimeEvent2;
  /**
   * Team sports: the side, kept under the id while any bookmaker still lists it that way (home and
   * away never swap while one lists them in that order). Null on a race (see `venue`) and on an
   * event with no two teams (see `event_name`).
   */
  homeTeam: string | null;
  /**
   * Team sports: the side, kept under the id while any bookmaker still lists it that way (home and
   * away never swap while one lists them in that order). Null on a race (see `venue`) and on an
   * event with no two teams (see `event_name`).
   */
  awayTeam: string | null;
  /**
   * Racing (horse and greyhound): the course, e.g. `Cheltenham`, `Doomben (AUS)`. Present only on a
   * race. The same string on every route that serves this id (`/v2/odds/raw`,
   * `/v2/odds/event/{id}`, the matched boards, `/v2/events`, `/v2/historical`), kept under the id
   * while any bookmaker still lists the race under that spelling. One string per course (since
   * 2026-11-14): its country tag in one spelling — `(AUS)`, `(US)`, `(NZL)`, `(HK)`, `(JPN)`… — an
   * overseas course our course table holds tagged even when no bookmaker tags it (`Fukushima
   * (JPN)`, `Woodbine (CAN)`; one it does not hold yet keeps the bookmakers' spelling), a UK or
   * Irish course plain, and a greyhound track and a racecourse of one name two courses (`The
   * Meadows (AUS)` greyhounds, `The Meadows (US)` harness); a greyhound meeting's words dropped
   * (`Hove`, not `Hove Bags`). An ante-post market carries its festival's course (`Cheltenham`), or
   * none, and its category as `event_name`.
   */
  venue?: string;
  /**
   * An event with no two teams that is not a race (a golf tournament, an outright, a special): its
   * name, e.g. `Austin Championship 2026`; and an ante-post race market: its category (`Ante-Post
   * Cheltenham Festival`), beside its festival's course as `venue` when it names one. Present only
   * on such an event; the same string on every route that serves this id. Any other race (horse or
   * greyhound) carries `venue` alone, except that a greyhound race a matched board lists
   * (`standard`) keeps there the name it was first served with (`21:04 Central Park`) beside
   * `venue`.
   */
  eventName?: string;
  bookmakers: Bookmaker[];
  /** `inPlay=include` or `only` only: `true` when the event's venues show it in play. */
  inPlay?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rawEvent2Schema: Schema<RawEvent2> = s.object<RawEvent2>(
  {
    id: s.string(),
    clusterId: s.nullable(s.string()),
    sportKey: s.string(),
    sportTitle: s.string(),
    competitionKey: s.optionalNullable(s.string()),
    previousIds: s.optional(s.array(s.string())),
    commenceTime: commenceTimeEvent2Schema,
    homeTeam: s.nullable(s.string()),
    awayTeam: s.nullable(s.string()),
    venue: s.optional(s.string()),
    eventName: s.optional(s.string()),
    bookmakers: s.array(s.lazy(() => bookmakerSchema)),
    inPlay: s.optional(s.boolean()),
    _keysMap: {
      clusterId: "cluster_id",
      sportKey: "sport_key",
      sportTitle: "sport_title",
      competitionKey: "competition_key",
      previousIds: "previous_ids",
      commenceTime: "commence_time",
      homeTeam: "home_team",
      awayTeam: "away_team",
      eventName: "event_name",
      inPlay: "in_play",
    },
  },
  { additionalProperties: s.json() },
);
