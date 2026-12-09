import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { market11Schema, type Market11 } from "./market11.js";
import { commenceTimeSchema, type CommenceTime } from "./unions/commence-time.js";

/**
 * One fixture. Ids are opaque and the same on every route: one fixture is one id, and that id never
 * changes for it.
 */
export type MatchedEvent2 = {
  /**
   * The event's id: opaque, one per fixture, the same on every route, and never changed once
   * served, whatever its exchanges, spellings or kick-off do next. An id found to name the same
   * fixture as one served earlier is merged into it and listed in that event's `previous_ids`.
   */
  eventId: string;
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
   * fixture with it, on this board or on `/v2/odds/raw` (the same list raw serves). Often several
   * for an event many bookmakers list; empty when none were; never this event's own id. Each
   * answers on `/v2/odds/event/{id}` and in `eventIds` as this event while this event is on the
   * board, and again if its fixture is listed again within 60 days. Since 2026-11-14.
   */
  previousIds?: string[];
  commenceTime: CommenceTime;
  /** Team sports. */
  homeTeam?: string | null;
  /** Team sports. */
  awayTeam?: string | null;
  /**
   * An event with no two teams that is not a horse race (a golf tournament, an outright): its name,
   * and an ante-post race market: its category (`Ante-Post Cheltenham Festival`) — the same string
   * every route serves for this id. A greyhound race keeps, on the matched boards that list one
   * (`standard`), the name it was first served with — its UK off time and course (`21:04 Central
   * Park`) — beside `venue`; `/v2/odds/raw`, the event route and `/v2/events` serve a greyhound
   * race's `venue` alone, as for every race.
   */
  eventName?: string;
  /**
   * Racing (horse and greyhound): the course, the same string every route serves for this id. One
   * string per course (since 2026-11-14): its country tag in one spelling — `(AUS)`, `(US)`,
   * `(NZL)`, `(HK)`, `(JPN)`… — an overseas course our course table holds tagged even when no
   * bookmaker tags it (`Fukushima (JPN)`, `Woodbine (CAN)`; one it does not hold yet keeps the
   * bookmakers' spelling), a UK or Irish course plain, and a greyhound track and a racecourse of
   * one name two courses (`The Meadows (AUS)` greyhounds, `The Meadows (US)` harness); a greyhound
   * meeting's words dropped (`Hove`, not `Hove Bags`). An ante-post market carries its festival's
   * course (`Cheltenham`), or none, and its category as `event_name`.
   */
  venue?: string | null;
  /** `inPlay=only` only: `true` when the event's venues show it in play. */
  inPlay?: boolean;
  markets: Market11[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const matchedEvent2Schema: Schema<MatchedEvent2> = s.object<MatchedEvent2>(
  {
    eventId: s.string(),
    sportKey: s.string(),
    sportTitle: s.string(),
    competitionKey: s.optionalNullable(s.string()),
    previousIds: s.optional(s.array(s.string())),
    commenceTime: commenceTimeSchema,
    homeTeam: s.optionalNullable(s.string()),
    awayTeam: s.optionalNullable(s.string()),
    eventName: s.optional(s.string()),
    venue: s.optionalNullable(s.string()),
    inPlay: s.optional(s.boolean()),
    markets: s.array(s.lazy(() => market11Schema)),
    _keysMap: {
      eventId: "event_id",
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
