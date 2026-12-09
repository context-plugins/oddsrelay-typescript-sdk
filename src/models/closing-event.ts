import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { bookmaker1Schema, type Bookmaker1 } from "./bookmaker1.js";

export type ClosingEvent = {
  id: string;
  sportKey?: string | null;
  sportTitle?: string | null;
  commenceTime?: string | null;
  homeTeam?: string | null;
  awayTeam?: string | null;
  /**
   * Racing (horse and greyhound): the course, e.g. `Cheltenham`, `Doomben (AUS)`. Present only on a
   * race. The same string on every route that serves this id (`/v2/odds/raw`,
   * `/v2/odds/event/{id}`, the matched boards, `/v2/events`, `/v2/historical`), kept under the id
   * while any bookmaker still lists the race under that spelling. One string per course (since
   * 2026-11-14): its country tag in one spelling — `(AUS)`, `(US)`, `(NZL)`, `(HK)`, `(JPN)`… — an
   * overseas course tagged even when no bookmaker tags it (`Fukushima (JPN)`, `Woodbine (CAN)`), a
   * UK or Irish course plain; a greyhound meeting's words dropped (`Hove`, not `Hove Bags`). An
   * ante-post market carries its festival's course (`Cheltenham`), or none, and its category as
   * `event_name`.
   */
  venue?: string;
  /**
   * An event with no two teams that is not a race (a golf tournament, an outright, a special): its
   * name, e.g. `Austin Championship 2026`. Present only on such an event; the same string on every
   * route that serves this id. A race (horse or greyhound) carries `venue` instead; the matched
   * boards alone keep a greyhound race's served `event_name` (`21:04 Central Park`).
   */
  eventName?: string;
  bookmakers: Bookmaker1[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const closingEventSchema: Schema<ClosingEvent> = s.object<ClosingEvent>(
  {
    id: s.string(),
    sportKey: s.optionalNullable(s.string()),
    sportTitle: s.optionalNullable(s.string()),
    commenceTime: s.optionalNullable(s.string()),
    homeTeam: s.optionalNullable(s.string()),
    awayTeam: s.optionalNullable(s.string()),
    venue: s.optional(s.string()),
    eventName: s.optional(s.string()),
    bookmakers: s.array(s.lazy(() => bookmaker1Schema)),
    _keysMap: {
      sportKey: "sport_key",
      sportTitle: "sport_title",
      commenceTime: "commence_time",
      homeTeam: "home_team",
      awayTeam: "away_team",
      eventName: "event_name",
    },
  },
  { additionalProperties: s.json() },
);
