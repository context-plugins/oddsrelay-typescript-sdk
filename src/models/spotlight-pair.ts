import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { back1InternalSchema, back1Schema, type Back1 } from "./back1.js";
import { lay2InternalSchema, lay2Schema, type Lay2 } from "./lay2.js";
import { market4Schema, type Market4 } from "./market4.js";

/** `home_team` and `away_team`, or a race's `venue`. */
export type SpotlightPair = {
  eventId: string;
  sportKey: string;
  sportTitle: string;
  homeTeam?: string;
  awayTeam?: string;
  /** ISO-8601 UTC. */
  commenceTime: string;
  /** The meeting (horse racing). */
  venue?: string;
  market: Market4;
  selection: string;
  back: Back1;
  lay: Lay2;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const spotlightPairProperties: s.Shape<SpotlightPair> = {
  eventId: s.string(),
  sportKey: s.string(),
  sportTitle: s.string(),
  homeTeam: s.optional(s.string()),
  awayTeam: s.optional(s.string()),
  commenceTime: s.string(),
  venue: s.optional(s.string()),
  market: market4Schema,
  selection: s.string(),
  back: back1InternalSchema,
  lay: lay2InternalSchema,
  _keysMap: {
    eventId: "event_id",
    sportKey: "sport_key",
    sportTitle: "sport_title",
    homeTeam: "home_team",
    awayTeam: "away_team",
    commenceTime: "commence_time",
  },
};

export const spotlightPairInternalSchema: Schema<SpotlightPair> = s.object<SpotlightPair>(
  spotlightPairProperties,
  { additionalProperties: s.json() },
);

export const spotlightPairSchema: Schema<SpotlightPair> = s.lazySchema(() =>
  s.object<SpotlightPair>(
    {
      ...spotlightPairProperties,
      back: back1Schema,
      lay: lay2Schema,
    },
    { additionalProperties: s.json() },
  ),
);
