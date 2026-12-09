import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { gapSchema, type Gap } from "./gap.js";

export type Meta2 = {
  /** @default "historical_event" */
  feedType?: "historical_event";
  region?: string;
  oddsFormat?: string;
  eventId: string;
  /** The event and every id merged with it. */
  ids: string[];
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
  from: string;
  to: string;
  count: number;
  version?: string;
  nextCursor: string | null;
  historical: boolean;
  /** Recording gaps read on this page: prices are unknown from a gap until the event's next row. */
  gaps: Gap[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const meta2Schema: Schema<Meta2> = s.object<Meta2>(
  {
    feedType: s.defaulted(s.literal("historical_event"), "historical_event"),
    region: s.optional(s.string()),
    oddsFormat: s.optional(s.string()),
    eventId: s.string(),
    ids: s.array(s.string()),
    sportKey: s.optionalNullable(s.string()),
    sportTitle: s.optionalNullable(s.string()),
    commenceTime: s.optionalNullable(s.string()),
    homeTeam: s.optionalNullable(s.string()),
    awayTeam: s.optionalNullable(s.string()),
    venue: s.optional(s.string()),
    eventName: s.optional(s.string()),
    from: s.string(),
    to: s.string(),
    count: s.int(),
    version: s.optional(s.string()),
    nextCursor: s.nullable(s.string()),
    historical: s.boolean(),
    gaps: s.array(s.lazy(() => gapSchema)),
    _keysMap: {
      feedType: "feed_type",
      oddsFormat: "odds_format",
      eventId: "event_id",
      sportKey: "sport_key",
      sportTitle: "sport_title",
      commenceTime: "commence_time",
      homeTeam: "home_team",
      awayTeam: "away_team",
      eventName: "event_name",
      nextCursor: "next_cursor",
    },
  },
  { additionalProperties: s.json() },
);
