import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Region = {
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
export type Region = (typeof Region)[keyof typeof Region] | (string & {});

export const regionSchema: EnumSchema<Region> = s.enumOf<Region>(Region);
