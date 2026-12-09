import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Which side of the event this outcome is: `home` and `away` are the event's own `home_team` and
 * `away_team` IN THIS SAME REPLY (read it against them, never against another region's reply: one
 * event id can be listed the other way round on another region), `draw` the draw, `over` and
 * `under` a total's. Given on h2h, 3-way h2h, draw-no-bet and half-time result markets (and their
 * periods), handicaps and asian handicaps, totals (`over_under` and its periods) and player props
 * (every `player_*` key and its periods: `over` or `under`, the player's own line), each with its
 * exchange `_lay` market; on a handicap it outranks the `Home`/`Away` in `name`. ABSENT means not
 * applicable (other markets, races, outrights, an event with no teams) or NOT KNOWN: a side is
 * given only when the venue's own listing places the outcome exactly, never guessed — absent never
 * means "neither". It can appear later for an outcome that had none (the venue's listing is placed
 * against the event once identified), and a value changes only when the venue really relists the
 * match the other way round; never otherwise.
 */
export const Side = {
  Home: "home",
  Away: "away",
  Draw: "draw",
  Over: "over",
  Under: "under",
} as const;
export type Side = (typeof Side)[keyof typeof Side] | (string & {});

export const sideSchema: EnumSchema<Side> = s.enumOf<Side>(Side);
