import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/**
 * `updatedSince` calls only, on the first page (envelope): the instant from which `removed` is
 * complete — your `updatedSince`, or a later instant when the log does not reach back that far
 * (removals are kept 30 minutes, and from our raw service's last start). When it is later than your
 * `updatedSince`, something may have left the board unseen: walk the board once without
 * `updatedSince`. Epoch seconds under `dateFormat=unix`, like every time on the page.
 */
export type RemovedSince = string | number;

export const removedSinceSchema: Schema<RemovedSince> = s.of<RemovedSince>(s.union([s.string(), s.int()]));
