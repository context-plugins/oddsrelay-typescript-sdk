import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Sport2 = {
  key: string;
  group: string;
  title: string;
  description: string;
  active: boolean;
  hasOutrights: boolean;
  /**
   * The region codes this row is listed for. A raw-only region's row is its own: a call returns one
   * row per key.
   */
  regions: string[];
  /**
   * Market keys seen under it on the matched boards; empty for a sport only `/v2/odds/raw` serves
   * (greyhound racing: raw lists each event's markets).
   */
  markets: string[];
  /**
   * The competition this row's `key` belongs to: the row's own key for a competition's row, the
   * competition an older key wholly belongs to, else null (a key several competitions share). Every
   * competition on a board has a row whose `key` equals its `competition_key`. Null on a row says
   * its key's spelling is used by more than one competition (bare `Premier League`): filter by an
   * event's own `competition_key` instead.
   */
  competitionKey?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sport2Schema: Schema<Sport2> = s.object<Sport2>(
  {
    key: s.string(),
    group: s.string(),
    title: s.string(),
    description: s.string(),
    active: s.boolean(),
    hasOutrights: s.boolean(),
    regions: s.array(s.string()),
    markets: s.array(s.string()),
    competitionKey: s.optionalNullable(s.string()),
    _keysMap: {
      hasOutrights: "has_outrights",
      competitionKey: "competition_key",
    },
  },
  { additionalProperties: s.json() },
);
