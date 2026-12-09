import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * `uk`, the archive's own region (default), or one international code. Each of the 20 international
 * codes is its own archive of its own venues: bookmakers, and in `ca` also STX (`stx_ca`, Ontario's
 * betting exchange, as /v2/odds/raw serves it there: its back prices under each market's key, its
 * lay prices under `<key>_lay`; `bookmakersOnly=true` leaves it out, and a file's `bookmakers_only`
 * says whether the file holds its rows), recorded from 2026-11-16T05:50Z, the lane's first
 * checkpoint (its first day 2026-11-16: an instant before that day is 400 `date_out_of_range` with
 * `earliest` 2026-11-16T00:00:00.000Z, one inside it before the first checkpoint 404 `no_history`),
 * `gr` from its switch-on at 2026-11-16T18:19Z (a `gr` page asked for before it is empty, and
 * free), with uk's tiers, release lag and rules. Outside the regions your key reads: 403
 * `region_not_in_scope`; any other code is 404 `unknown_region`.
 */
export const RegionVariantVqsiro = {
  Uk: "uk",
  Za: "za",
  Ng: "ng",
  Us: "us",
  Tz: "tz",
  Ke: "ke",
  Gh: "gh",
  Au: "au",
  Ca: "ca",
  Zm: "zm",
  Ug: "ug",
  Cm: "cm",
  Ci: "ci",
  Sn: "sn",
  Cd: "cd",
  Mz: "mz",
  Mw: "mw",
  Nz: "nz",
  Rw: "rw",
  Global: "global",
  Gr: "gr",
} as const;
export type RegionVariantVqsiro =
  | (typeof RegionVariantVqsiro)[keyof typeof RegionVariantVqsiro]
  | (string & {});

export const regionVariantVqsiroSchema: EnumSchema<RegionVariantVqsiro> =
  s.enumOf<RegionVariantVqsiro>(RegionVariantVqsiro);
