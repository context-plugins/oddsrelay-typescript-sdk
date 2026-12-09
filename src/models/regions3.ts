import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { boardSchema, type Board } from "./board.js";
import { coverageModel1Schema, type CoverageModel1 } from "./coverage-model1.js";

export type Regions3 = {
  code: string;
  name: string;
  requestable: boolean;
  /** Bookmakers with rows now. */
  bookmakers: number;
  exchanges: string[];
  matchedCoverage: boolean;
  coverageModel: CoverageModel1;
  exchangeAvailable: boolean;
  board: Board;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const regions3Schema: Schema<Regions3> = s.object<Regions3>(
  {
    code: s.string(),
    name: s.string(),
    requestable: s.boolean(),
    bookmakers: s.int(),
    exchanges: s.array(s.string()),
    matchedCoverage: s.boolean(),
    coverageModel: coverageModel1Schema,
    exchangeAvailable: s.boolean(),
    board: boardSchema,
    _keysMap: {
      matchedCoverage: "matched_coverage",
      coverageModel: "coverage_model",
      exchangeAvailable: "exchange_available",
    },
  },
  { additionalProperties: s.json() },
);
