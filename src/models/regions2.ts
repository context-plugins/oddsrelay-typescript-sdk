import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { regions3Schema, type Regions3 } from "./regions3.js";

export type Regions2 = {
  version: string;
  defaultRegion: string;
  regions: Regions3[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const regions2Schema: Schema<Regions2> = s.object<Regions2>(
  {
    version: s.string(),
    defaultRegion: s.string(),
    regions: s.array(s.lazy(() => regions3Schema)),
    _keysMap: {
      defaultRegion: "default_region",
    },
  },
  { additionalProperties: s.json() },
);
