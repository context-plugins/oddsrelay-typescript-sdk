import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { legInternalSchema, legSchema, type Leg } from "./leg.js";

export type SpotlightArb = {
  eventId: string;
  sportKey: string;
  sportTitle: string;
  homeTeam: string;
  awayTeam: string;
  /** ISO-8601 UTC. */
  commenceTime: string;
  /** @default "h2h" */
  market?: "h2h";
  /** Home, `Draw`, away. */
  legs: Leg[];
  /** 100 / Σ(1 / price), two places. */
  rating: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const spotlightArbProperties: s.Shape<SpotlightArb> = {
  eventId: s.string(),
  sportKey: s.string(),
  sportTitle: s.string(),
  homeTeam: s.string(),
  awayTeam: s.string(),
  commenceTime: s.string(),
  market: s.defaulted(s.literal("h2h"), "h2h"),
  legs: s.array(s.lazy(() => legInternalSchema)),
  rating: s.float64(),
  _keysMap: {
    eventId: "event_id",
    sportKey: "sport_key",
    sportTitle: "sport_title",
    homeTeam: "home_team",
    awayTeam: "away_team",
    commenceTime: "commence_time",
  },
};

export const spotlightArbInternalSchema: Schema<SpotlightArb> = s.object<SpotlightArb>(
  spotlightArbProperties,
  { additionalProperties: s.json() },
);

export const spotlightArbSchema: Schema<SpotlightArb> = s.lazySchema(() =>
  s.object<SpotlightArb>(
    {
      ...spotlightArbProperties,
      legs: s.array(s.lazy(() => legSchema)).check(s.minLength(3), s.maxLength(3)),
    },
    { additionalProperties: s.json() },
  ),
);
