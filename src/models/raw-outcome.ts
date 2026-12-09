import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sideSchema, type Side } from "./side.js";
import { backPriceSchema, type BackPrice } from "./unions/back-price.js";
import { layPriceSchema, type LayPrice } from "./unions/lay-price.js";
import { priceSchema, type Price } from "./unions/price.js";

/**
 * A bookmaker quote is `{name, price}`. An exchange's back quote is `{name, price,
 * back_available}`; a venue quoting a lay side is `{name, back_price, lay_price, available}`, and
 * racing's combined exchange row is `{name, back_price, lay_price, available, back_available}`.
 * Both stakes are in GBP and are the BACKER'S STAKE that can be matched at that price at the
 * venue's latest read, on every exchange (Betfair Exchange, Matchbook, Smarkets): `available`
 * beside `lay_price` (a layer's liability there is `available` x (`lay_price` - 1)),
 * `back_available` beside the back price (`price`, or racing's `back_price`). Both are left out
 * under `includeLiquidity=false`, and `back_available` wherever the venue gave no back stake. No
 * commission is applied. Where known, an outcome also carries `side` and `point` (both after every
 * other field): `side` is which side of the EVENT the outcome is, `point` its line. Raw keeps every
 * venue's own names, so on an h2h market `side` says which team a spelling names (`HOU Texans`
 * under `Houston Texans v Indianapolis Colts` is `home`), and on a handicap market `side` is the
 * truth while the word `Home` or `Away` in `name` is the BOOKMAKER's own listing order: venues list
 * a US game either way round, so one venue's `Home +7.5 Points` can be the event's away team
 * (`side: away`, `point: 7.5`). On a player market, an outcome also says WHO: `description` is the
 * player, one spelling of him across venues, events and regions (after `point`, the-odds-api's
 * field for it), and a player prop (`Hunter Dickinson: Over 22.5 Points`) carries its `side`
 * (`over` or `under`) and `point` (22.5) too. `name` is never changed.
 */
export type RawOutcome = {
  name: string;
  price?: Price;
  backPrice?: BackPrice;
  layPrice?: LayPrice;
  available?: number | null;
  backAvailable?: number | null;
  side?: Side;
  /**
   * The line, exactly as `name` reads it: signed on a handicap (`Home -12.5 Points` is -12.5, `Away
   * +7 Points` is 7), unsigned on a total (`Over 43.5 Points` is 43.5) — the same field as a
   * matched outcome's `point`. On a handicap it is the line of the team `side` names, so the
   * event's home team's even-money line has one sign at every venue whatever `name` says. On a
   * player prop it is the player's line (`Hunter Dickinson: Over 22.5 Points` is 22.5). Absent
   * where the market has no line or `name` does not follow `<Home|Away|Over|Under> <line> [<unit>]
   * [(<period>)]` (a player prop: `<player>: <Over|Under> <line> <stat> [(<period>)]`); given even
   * where `side` is not known.
   */
  point?: number;
  /**
   * The player this outcome is about, on a player market: a player prop (every `player_*` key), a
   * goalscorer market (`first_goalscorer`, `last_goalscorer`, `goalscorer_2plus`,
   * `goalscorer_hattrick`) or a cricket player market (`top_batsman`, `top_bowler` and their
   * `_home`/`_away`, `player_of_the_match`), each with its periods and its exchange `_lay` market.
   * ONE spelling of the player on every venue, event and region where we know him: `Stansfield, J`,
   * `J Stansfield` and `Jay Stansfield` all read `Jay Stansfield`, so a player is matched across
   * venues by `description` alone. Never another player: where two spellings cannot be shown to be
   * one man (a name two players could have, a spelling not yet confirmed), the venue's own spelling
   * is kept, written `First Last` (`Akman, Hamza` reads `Hamza Akman`). In one bookmaker's market
   * two of its own spellings never share a `description` (each keeps its own), so (`description`,
   * `side`, `point`) names one outcome there. Absent on an outcome that names no player (`No
   * Goalscorer`) and on every other market. It can change for an outcome when our nightly name
   * review learns or renames the player; follow one price by the event id, the market and `name`,
   * which never change.
   */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rawOutcomeSchema: Schema<RawOutcome> = s.object<RawOutcome>(
  {
    name: s.string(),
    price: s.optional(s.lazy(() => priceSchema)),
    backPrice: s.optional(s.lazy(() => backPriceSchema)),
    layPrice: s.optional(s.lazy(() => layPriceSchema)),
    available: s.optionalNullable(s.float64()),
    backAvailable: s.optionalNullable(s.float64()),
    side: s.optional(s.lazy(() => sideSchema)),
    point: s.optional(s.float64()),
    description: s.optional(s.string()),
    _keysMap: {
      backPrice: "back_price",
      layPrice: "lay_price",
      backAvailable: "back_available",
    },
  },
  { additionalProperties: s.json() },
);
