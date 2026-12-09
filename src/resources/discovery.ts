import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { anyAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  dateFormatVariantKwnvluSchema,
  type DateFormatVariantKwnvlu,
} from "../models/date-format-variant-kwnvlu.js";
import {
  dateFormatVariantYtqjesSchema,
  type DateFormatVariantYtqjes,
} from "../models/date-format-variant-ytqjes.js";
import { error400Schema, type Error400 } from "../models/error400.js";
import { error4002Schema, type Error4002 } from "../models/error4002.js";
import { error401Schema, type Error401 } from "../models/error401.js";
import { error403Schema, type Error403 } from "../models/error403.js";
import { error4032Schema, type Error4032 } from "../models/error4032.js";
import { error410InternalSchema, type Error410 } from "../models/error410.js";
import { error429Schema, type Error429 } from "../models/error429.js";
import { error4292Schema, type Error4292 } from "../models/error4292.js";
import { error503Schema, type Error503 } from "../models/error503.js";
import { formatVariantXdiqbbSchema, type FormatVariantXdiqbb } from "../models/format-variant-xdiqbb.js";
import { regionsSchema, type Regions } from "../models/regions.js";
import {
  v2BookmakersResponseListBookmakersSchema,
  type V2BookmakersResponseListBookmakers,
} from "../models/unions/v2-bookmakers-response-list-bookmakers.js";
import {
  v2EventsResponseListEventsSchema,
  type V2EventsResponseListEvents,
} from "../models/unions/v2-events-response-list-events.js";
import {
  v2SportsResponseListSportsSchema,
  type V2SportsResponseListSports,
} from "../models/unions/v2-sports-response-list-sports.js";
import {
  v2EventsChangesResponseInternalSchema,
  type V2EventsChangesResponse,
} from "../models/v2-events-changes-response.js";
import {
  v2EventsStateResponseInternalSchema,
  type V2EventsStateResponse,
} from "../models/v2-events-state-response.js";
import {
  v2Events404ErrorListEventsSchema,
  type V2Events404ErrorListEvents,
} from "../models/v2-events404-error-list-events.js";
import {
  v2Sports404ErrorListSportsSchema,
  type V2Sports404ErrorListSports,
} from "../models/v2-sports404-error-list-sports.js";
import type { Servers } from "../servers.js";

/**
 * Sports, events, venues, regions. Free.
 */
export class Discovery {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * eventChanges
   *
   * @remarks
   * The event-state register's ordered log for one region's lane, from `since` (a snapshot's FIRST
   * `meta.since`, then each reply's `meta.next_since`). Free, like `/v2/events`. Each change
   * carries the FULL row after it (`event`): replace your row with it whenever its `seq` is above
   * yours, whatever `change` says, including values you do not know. A call scans at most 50,000
   * positions of the log: while `meta.more` is true call again at once with `meta.next_since` (a
   * reply can be empty and still have `more`), then store `meta.next_since` and call again in about
   * 30 s. Filters run on each change as it was written: send exactly your snapshot's filters. A
   * `descriptors` change passes `sports` and `leagues` when the event passes before or after it (an
   * event that leaves your filters still reaches you with its new row); a `kickoff` passes a
   * kick-off window when its old or new kick-off is inside; a `merged` change passes when the
   * merged id does. A kick-off window selects on each change's kick-off at the time of the change:
   * use a fixed window (re-snapshot to move it) or none. On 410 `since_expired`, snapshot again,
   * then look up with `/v2/events/state?eventIds=` every id you hold that the new snapshot lacks,
   * before you hide it. Your account's scope is a ceiling, judged before or after each change like
   * `sports`.
   *
   * @returns A page. Gzip unless refused (over 1 kB).
   *
   * @throws {@link Discovery.EventChangesError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link OddsrelayError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  eventChanges(
    request: Discovery.EventChangesRequest,
    options?: RequestOptions,
  ): ApiPromise<V2EventsChangesResponse, Discovery.EventChangesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/events/changes"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.apiKeyHeader),
        pathParams: [],
        query: [
          { name: "since", value: request.since, schema: s.string() },
          { name: "region", value: request.region, schema: s.optional(s.string()) },
          { name: "sports", value: request.sports, schema: s.optional(s.string()) },
          { name: "leagues", value: request.leagues, schema: s.optional(s.string()) },
          { name: "eventIds", value: request.eventIds, schema: s.optional(s.string()) },
          { name: "commenceTimeFrom", value: request.commenceTimeFrom, schema: s.optional(s.string()) },
          { name: "commenceTimeTo", value: request.commenceTimeTo, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 1000) },
          {
            name: "dateFormat",
            value: request.dateFormat,
            schema: s.optional(s.lazy(() => dateFormatVariantKwnvluSchema)),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: v2EventsChangesResponseInternalSchema },
        errorFactory: Discovery.EventChangesError,
      },
      options,
    );
  }

  /**
   * eventStates
   *
   * @remarks
   * The event-state register's snapshot: each event's FATE in one region's lane, judged across
   * every venue we read, not only your bookmakers — `scheduled` (not known to be over or
   * withdrawn), `started` (pre-match is over), `gone` (withdrawn, confirmed; not issued yet: the
   * changelog dates its start) or `merged` (a duplicate of `merged_into`). Free, like `/v2/events`;
   * it counts against your flood and in-flight caps. Rows are ordered by id and paged with `cursor`
   * (300 s); each page is read in one transaction with the log position in `meta.since`: keep the
   * FIRST page's and follow `/v2/events/changes` from it with the same `region` and filters. List
   * your events from raw (`/v2/odds/raw`), and use these routes for each event's fate: keep an
   * event listed while its state is `scheduled`, even when raw has no prices for it right now; hide
   * it, but keep its row, while it is `started`, `gone` or `merged`. The register covers the ids
   * raw serves in the lane; an id served only on the matched boards answers in `meta.unknown_ids`.
   * Your account's scope is a ceiling: rows outside its sports are never returned. The client
   * recipe and the windows table (K, G and C per sport) are in the docs.
   *
   * @returns A page. Gzip unless refused (over 1 kB).
   *
   * @throws {@link Discovery.EventStatesError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link OddsrelayError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  eventStates(
    request: Discovery.EventStatesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<V2EventsStateResponse, Discovery.EventStatesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/events/state"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.apiKeyHeader),
        pathParams: [],
        query: [
          { name: "region", value: request.region, schema: s.optional(s.string()) },
          { name: "sports", value: request.sports, schema: s.optional(s.string()) },
          { name: "leagues", value: request.leagues, schema: s.optional(s.string()) },
          { name: "eventIds", value: request.eventIds, schema: s.optional(s.string()) },
          { name: "states", value: request.states, schema: s.optional(s.string()) },
          { name: "commenceTimeFrom", value: request.commenceTimeFrom, schema: s.optional(s.string()) },
          { name: "commenceTimeTo", value: request.commenceTimeTo, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 1000) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
          {
            name: "dateFormat",
            value: request.dateFormat,
            schema: s.optional(s.lazy(() => dateFormatVariantKwnvluSchema)),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: v2EventsStateResponseInternalSchema },
        errorFactory: Discovery.EventStatesError,
      },
      options,
    );
  }

  /**
   * listBookmakers
   *
   * @remarks
   * Every bookmaker and exchange key the API serves, with its display name, regions and kind. Free.
   * Takes no `region`: a `region` parameter is 400.
   *
   * @returns The catalogue. Gzip unless refused (over 1 kB).
   *
   * @throws {@link Discovery.ListBookmakersError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link OddsrelayError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listBookmakers(
    request: Discovery.ListBookmakersRequest = {},
    options?: RequestOptions,
  ): ApiPromise<V2BookmakersResponseListBookmakers, Discovery.ListBookmakersError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/bookmakers"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.apiKeyHeader),
        pathParams: [],
        query: [
          {
            name: "format",
            value: request.format,
            schema: s.optional(s.lazy(() => formatVariantXdiqbbSchema)),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: v2BookmakersResponseListBookmakersSchema },
        errorFactory: Discovery.ListBookmakersError,
      },
      options,
    );
  }

  /**
   * listEvents
   *
   * @remarks
   * The events on the matched boards under one sport key or prefix, with the boards carrying each.
   * Free. Paged 250 at a time in (kick-off, id) order; a cursor resumes strictly after the last
   * event it saw, so an event whose kick-off moves across the cursor during a walk can appear twice
   * or be missed: dedupe by `id` and take a missed event on the next walk. A cursor expires 300 s
   * after it was issued. `region` missing means `uk`.
   *
   * @returns A page. Gzip unless refused (over 1 kB).
   *
   * @throws {@link Discovery.ListEventsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link OddsrelayError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listEvents(
    request: Discovery.ListEventsRequest,
    options?: RequestOptions,
  ): ApiPromise<V2EventsResponseListEvents, Discovery.ListEventsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/events"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.apiKeyHeader),
        pathParams: [],
        query: [
          { name: "sport", value: request.sport, schema: s.string() },
          { name: "region", value: request.region, schema: s.optional(s.string()) },
          {
            name: "format",
            value: request.format,
            schema: s.optional(s.lazy(() => formatVariantXdiqbbSchema)),
          },
          {
            name: "dateFormat",
            value: request.dateFormat,
            schema: s.optional(s.lazy(() => dateFormatVariantYtqjesSchema)),
          },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
          { name: "eventIds", value: request.eventIds, schema: s.optional(s.string()) },
          { name: "commenceTimeFrom", value: request.commenceTimeFrom, schema: s.optional(s.string()) },
          { name: "commenceTimeTo", value: request.commenceTimeTo, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: v2EventsResponseListEventsSchema },
        errorFactory: Discovery.ListEventsError,
      },
      options,
    );
  }

  /**
   * listRegions
   *
   * @remarks
   * The regions your key covers that have live bookmakers here, with each region's exchanges and
   * coverage model. Free.
   *
   * @returns The regions. Gzip unless refused (over 1 kB).
   *
   * @throws {@link Discovery.ListRegionsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link OddsrelayError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listRegions(options?: RequestOptions): ApiPromise<Regions, Discovery.ListRegionsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/regions"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.apiKeyHeader),
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: regionsSchema },
        errorFactory: Discovery.ListRegionsError,
      },
      options,
    );
  }

  /**
   * listSports
   *
   * @remarks
   * Every competition on the matched boards, grouped, with the market keys seen under each. Free.
   * Paged 250 rows at a time in (group, key) order; a cursor expires 300 s after it was issued.
   * `region` missing means `uk`; discovery is not scoped to your key's regions.
   *
   * @returns A page. Gzip unless refused (over 1 kB).
   *
   * @throws {@link Discovery.ListSportsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link OddsrelayError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listSports(
    request: Discovery.ListSportsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<V2SportsResponseListSports, Discovery.ListSportsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/sports"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.apiKeyHeader),
        pathParams: [],
        query: [
          { name: "region", value: request.region, schema: s.optional(s.string()) },
          {
            name: "format",
            value: request.format,
            schema: s.optional(s.lazy(() => formatVariantXdiqbbSchema)),
          },
          {
            name: "dateFormat",
            value: request.dateFormat,
            schema: s.optional(s.lazy(() => dateFormatVariantYtqjesSchema)),
          },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: v2SportsResponseListSportsSchema },
        errorFactory: Discovery.ListSportsError,
      },
      options,
    );
  }
}

export namespace Discovery {
  export type EventChangesRequest = {
    /**
     * Required: the position to follow from, `meta.since` of a snapshot's FIRST page or the
     * previous call's `meta.next_since`. Missing is 400 `missing_param`; not of the form
     * `<epoch>.<seq>` 400 `bad_request`; one this lane can no longer serve 410 `since_expired` with
     * `oldest_since`.
     */
    since: string;
    /**
     * ONE lowercase region code; missing means `uk`. Event ids are shared across regions wherever
     * the two listings can be matched: a fixture `uk` lists carries its `uk` id on any other
     * region, and an id merged across regions keeps answering in `previous_ids` on its own region's
     * routes. Not matched across regions yet, so served under their own region's id: horse and
     * greyhound racing, outright markets, virtual games, and a fixture two regions list too
     * differently to join. `since` tokens still belong to one lane: `uk`, or every other region. A
     * comma list, the parameter sent twice or an uppercase code is 400 `bad_request`; an unknown
     * code, one another service answers, or one whose lane is not switched on here is 404
     * `unknown_region`.
     */
    region?: string;
    /**
     * Comma-separated, at most 20, lowercased, judged exactly as raw's `sports`: a row passes when
     * its `sport_key` starts with a value, its sport name (`football`) equals one, its competition
     * is the one a competition key names, or a key one of its venues files it under starts with a
     * value. Unknown is 400 `unknown_sport` with `valid`. Inside your account's scope (the sports
     * of the products your key holds); outside, 403 `sport_not_in_plan`.
     */
    sports?: string;
    /**
     * Comma-separated, at most 40: competition names (an event's league or `sport_title`),
     * lowercased. Not checked against a catalogue.
     */
    leagues?: string;
    /**
     * Comma-separated, at most 50 event ids: only their changes. Add a survivor when one of yours
     * is merged.
     */
    eventIds?: string;
    /**
     * Events kicking off at or after this ISO-8601 instant (no offset = UTC; a fraction of a second
     * rounds up). Not ISO-8601 is 400; on the matched boards a From after To is 400.
     */
    commenceTimeFrom?: string;
    /** Events kicking off at or before this ISO-8601 instant (no offset = UTC). */
    commenceTimeTo?: string;
    /** Changes per call, 1-5000 (default 1000). Anything else is 400. @default 1000 */
    limit?: number;
    /**
     * `iso` (default, second-precision ISO-8601 UTC) or `unix` (epoch seconds) for `commence_time`,
     * `from_commence_time`, `state_since`, `first_seen`, `at` and `meta.as_of`. `board_version`,
     * `X-OddsRelay-Version` and `meta.processed_at` never change.
     */
    dateFormat?: DateFormatVariantKwnvlu;
  };

  export const eventChangesRequestSchema: Schema<EventChangesRequest> = s.lazySchema(() =>
    s.object<EventChangesRequest>({
      since: s.string().check(s.pattern("^[0-9a-fA-F]{8}\\.[0-9]+$")),
      region: s.optional(s.string()),
      sports: s.optional(s.string()),
      leagues: s.optional(s.string()),
      eventIds: s.optional(s.string()),
      commenceTimeFrom: s.optional(s.string()),
      commenceTimeTo: s.optional(s.string()),
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(5000)), 1000),
      dateFormat: s.optional(s.lazy(() => dateFormatVariantKwnvluSchema)),
    }),
  );

  export class EventChangesError extends ApiError {
    declare readonly payload:
      | Declared<"error304", undefined>
      | Declared<"error4032", Error4032>
      | Declared<"error503", Error503>
      | Declared<"error40322", Error4032>
      | Declared<"error4002", Error4002>
      | Declared<"error410", Error410>
      | Declared<"error4292", Error4292>
      | Declared<"error400", Error400>
      | Declared<"error403", Error403>
      | Declared<"error502", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<EventChangesError> = [
      { on: 304, kind: "error304", decode: { kind: "empty" } },
      { on: 400, kind: "error4032", decode: { kind: "json", schema: error4032Schema } },
      { on: 401, kind: "error503", decode: { kind: "json", schema: error503Schema } },
      { on: 403, kind: "error40322", decode: { kind: "json", schema: error4032Schema } },
      { on: 404, kind: "error4002", decode: { kind: "json", schema: error4002Schema } },
      { on: 410, kind: "error410", decode: { kind: "json", schema: error410InternalSchema } },
      { on: 429, kind: "error4292", decode: { kind: "json", schema: error4292Schema } },
      { on: 500, kind: "error400", decode: { kind: "json", schema: error400Schema } },
      { on: 503, kind: "error403", decode: { kind: "json", schema: error403Schema } },
      { on: 502, kind: "error502", decode: { kind: "empty" } },
    ];
  }

  export type EventStatesRequest = {
    /**
     * ONE lowercase region code; missing means `uk`. Event ids are shared across regions wherever
     * the two listings can be matched: a fixture `uk` lists carries its `uk` id on any other
     * region, and an id merged across regions keeps answering in `previous_ids` on its own region's
     * routes. Not matched across regions yet, so served under their own region's id: horse and
     * greyhound racing, outright markets, virtual games, and a fixture two regions list too
     * differently to join. `since` tokens still belong to one lane: `uk`, or every other region. A
     * comma list, the parameter sent twice or an uppercase code is 400 `bad_request`; an unknown
     * code, one another service answers, or one whose lane is not switched on here is 404
     * `unknown_region`.
     */
    region?: string;
    /**
     * Comma-separated, at most 20, lowercased, judged exactly as raw's `sports`: a row passes when
     * its `sport_key` starts with a value, its sport name (`football`) equals one, its competition
     * is the one a competition key names, or a key one of its venues files it under starts with a
     * value. Unknown is 400 `unknown_sport` with `valid`. Inside your account's scope (the sports
     * of the products your key holds); outside, 403 `sport_not_in_plan`.
     */
    sports?: string;
    /**
     * Comma-separated, at most 40: competition names (an event's league or `sport_title`),
     * lowercased. Not checked against a catalogue.
     */
    leagues?: string;
    /**
     * Comma-separated, at most 50 event ids: one page holding each id's own row, plus each merged
     * id's final survivor, deduplicated and ordered by id. `sports`, `leagues` and the kick-off
     * window are not applied, and a survivor is returned whatever its sport, window or state; your
     * account's scope still applies. An id with no row here, or outside your scope, is listed in
     * `meta.unknown_ids`. `cursor` cannot be sent with it.
     */
    eventIds?: string;
    /**
     * Comma-separated: `scheduled`, `started`, `gone`, `merged`. Default `scheduled`; all four with
     * `eventIds`. Without `eventIds`, any value but `scheduled` needs `commenceTimeFrom` and
     * `commenceTimeTo` at most 7 days apart. Any other value is 400 `bad_request`.
     */
    states?: string;
    /**
     * Events kicking off at or after this ISO-8601 instant (no offset = UTC; a fraction of a second
     * rounds up). Not ISO-8601 is 400; on the matched boards a From after To is 400.
     */
    commenceTimeFrom?: string;
    /** Events kicking off at or before this ISO-8601 instant (no offset = UTC). */
    commenceTimeTo?: string;
    /** Rows per page, 1-1000 (default 1000). Anything else is 400. @default 1000 */
    limit?: number;
    /**
     * The previous page's `meta.next_cursor`. This route sends no `X-Next-Cursor` header: page with
     * the envelope. A cursor is bound to no account and expires 300 s after it was issued: 400
     * `cursor expired: start again from the first page`; any other shape 400 `cursor not
     * recognised: start again from the first page`. With `eventIds` (always one page) it is 400.
     */
    cursor?: string;
    /**
     * `iso` (default, second-precision ISO-8601 UTC) or `unix` (epoch seconds) for `commence_time`,
     * `from_commence_time`, `state_since`, `first_seen`, `at` and `meta.as_of`. `board_version`,
     * `X-OddsRelay-Version` and `meta.processed_at` never change.
     */
    dateFormat?: DateFormatVariantKwnvlu;
  };

  export const eventStatesRequestSchema: Schema<EventStatesRequest> = s.lazySchema(() =>
    s.object<EventStatesRequest>({
      region: s.optional(s.string()),
      sports: s.optional(s.string()),
      leagues: s.optional(s.string()),
      eventIds: s.optional(s.string()),
      states: s.optional(s.string()),
      commenceTimeFrom: s.optional(s.string()),
      commenceTimeTo: s.optional(s.string()),
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(1000)), 1000),
      cursor: s.optional(s.string()),
      dateFormat: s.optional(s.lazy(() => dateFormatVariantKwnvluSchema)),
    }),
  );

  export class EventStatesError extends ApiError {
    declare readonly payload:
      | Declared<"error304", undefined>
      | Declared<"error4032", Error4032>
      | Declared<"error503", Error503>
      | Declared<"error40322", Error4032>
      | Declared<"error4002", Error4002>
      | Declared<"error4292", Error4292>
      | Declared<"error400", Error400>
      | Declared<"error403", Error403>
      | Declared<"error502", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<EventStatesError> = [
      { on: 304, kind: "error304", decode: { kind: "empty" } },
      { on: 400, kind: "error4032", decode: { kind: "json", schema: error4032Schema } },
      { on: 401, kind: "error503", decode: { kind: "json", schema: error503Schema } },
      { on: 403, kind: "error40322", decode: { kind: "json", schema: error4032Schema } },
      { on: 404, kind: "error4002", decode: { kind: "json", schema: error4002Schema } },
      { on: 429, kind: "error4292", decode: { kind: "json", schema: error4292Schema } },
      { on: 500, kind: "error400", decode: { kind: "json", schema: error400Schema } },
      { on: 503, kind: "error403", decode: { kind: "json", schema: error403Schema } },
      { on: 502, kind: "error502", decode: { kind: "empty" } },
    ];
  }

  export type ListBookmakersRequest = {
    /**
     * `envelope` (default): `{meta, data}`. `bare`: the `data` array alone, `meta` moved to `X-*`
     * headers.
     */
    format?: FormatVariantXdiqbb;
  };

  export class ListBookmakersError extends ApiError {
    declare readonly payload:
      | Declared<"error304", undefined>
      | Declared<"error429", Error429>
      | Declared<"error503", Error503>
      | Declared<"error4292", Error4292>
      | Declared<"error401", Error401>
      | Declared<"error400", Error400>
      | Declared<"error403", Error403>
      | Declared<"error502", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListBookmakersError> = [
      { on: 304, kind: "error304", decode: { kind: "empty" } },
      { on: 400, kind: "error429", decode: { kind: "json", schema: error429Schema } },
      { on: 401, kind: "error503", decode: { kind: "json", schema: error503Schema } },
      { on: 403, kind: "error4292", decode: { kind: "json", schema: error4292Schema } },
      { on: 429, kind: "error401", decode: { kind: "json", schema: error401Schema } },
      { on: 500, kind: "error400", decode: { kind: "json", schema: error400Schema } },
      { on: 503, kind: "error403", decode: { kind: "json", schema: error403Schema } },
      { on: 502, kind: "error502", decode: { kind: "empty" } },
    ];
  }

  export type ListEventsRequest = {
    /**
     * Required: a sport key or a prefix of one as `/v2/sports` lists them. Missing is 400
     * `missing_param`; unknown 400 `unknown_sport` with `valid`.
     */
    sport: string;
    /**
     * ONE lowercase region code (`/v2/regions` lists yours). Missing means `uk`: on a data route
     * only when your key covers `uk`, else 400 `region_required` naming a code your key has; on
     * discovery and keyless routes always. A comma list, the parameter sent twice or an uppercase
     * code is 400 `bad_request`; an unknown code, or one with no live bookmaker here, is 404
     * `unknown_region`.
     */
    region?: string;
    /**
     * `envelope` (default): `{meta, data}`. `bare`: the `data` array alone, `meta` moved to `X-*`
     * headers.
     */
    format?: FormatVariantXdiqbb;
    /**
     * `iso` (default, ISO-8601 UTC) or `unix` (integer epoch seconds) for `commence_time`,
     * `processed_at` and `last_update`. `standard` and `dutching` serve iso only: anything else is
     * 400.
     */
    dateFormat?: DateFormatVariantYtqjes;
    /**
     * The previous page's `meta.next_cursor` (or `X-Next-Cursor`). A cursor is bound to no account
     * and expires 300 s after it was issued: 400 `cursor expired: start again from the first page`;
     * any other shape 400 `cursor not recognised: start again from the first page`.
     */
    cursor?: string;
    /** Comma-separated, at most 50 event ids. */
    eventIds?: string;
    /**
     * Events kicking off at or after this ISO-8601 instant (no offset = UTC; a fraction of a second
     * rounds up). Not ISO-8601 is 400; on the matched boards a From after To is 400.
     */
    commenceTimeFrom?: string;
    /** Events kicking off at or before this ISO-8601 instant (no offset = UTC). */
    commenceTimeTo?: string;
  };

  export class ListEventsError extends ApiError {
    declare readonly payload:
      | Declared<"error304", undefined>
      | Declared<"error429", Error429>
      | Declared<"error503", Error503>
      | Declared<"error4292", Error4292>
      | Declared<"v2Events404ErrorListEvents", V2Events404ErrorListEvents>
      | Declared<"error401", Error401>
      | Declared<"error400", Error400>
      | Declared<"error403", Error403>
      | Declared<"error502", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListEventsError> = [
      { on: 304, kind: "error304", decode: { kind: "empty" } },
      { on: 400, kind: "error429", decode: { kind: "json", schema: error429Schema } },
      { on: 401, kind: "error503", decode: { kind: "json", schema: error503Schema } },
      { on: 403, kind: "error4292", decode: { kind: "json", schema: error4292Schema } },
      {
        on: 404,
        kind: "v2Events404ErrorListEvents",
        decode: { kind: "json", schema: v2Events404ErrorListEventsSchema },
      },
      { on: 429, kind: "error401", decode: { kind: "json", schema: error401Schema } },
      { on: 500, kind: "error400", decode: { kind: "json", schema: error400Schema } },
      { on: 503, kind: "error403", decode: { kind: "json", schema: error403Schema } },
      { on: 502, kind: "error502", decode: { kind: "empty" } },
    ];
  }

  export class ListRegionsError extends ApiError {
    declare readonly payload:
      | Declared<"error429", Error429>
      | Declared<"error503", Error503>
      | Declared<"error4292", Error4292>
      | Declared<"error401", Error401>
      | Declared<"error400", Error400>
      | Declared<"error403", Error403>
      | Declared<"error502", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListRegionsError> = [
      { on: 400, kind: "error429", decode: { kind: "json", schema: error429Schema } },
      { on: 401, kind: "error503", decode: { kind: "json", schema: error503Schema } },
      { on: 403, kind: "error4292", decode: { kind: "json", schema: error4292Schema } },
      { on: 429, kind: "error401", decode: { kind: "json", schema: error401Schema } },
      { on: 500, kind: "error400", decode: { kind: "json", schema: error400Schema } },
      { on: 503, kind: "error403", decode: { kind: "json", schema: error403Schema } },
      { on: 502, kind: "error502", decode: { kind: "empty" } },
    ];
  }

  export type ListSportsRequest = {
    /**
     * ONE lowercase region code (`/v2/regions` lists yours). Missing means `uk`: on a data route
     * only when your key covers `uk`, else 400 `region_required` naming a code your key has; on
     * discovery and keyless routes always. A comma list, the parameter sent twice or an uppercase
     * code is 400 `bad_request`; an unknown code, or one with no live bookmaker here, is 404
     * `unknown_region`.
     */
    region?: string;
    /**
     * `envelope` (default): `{meta, data}`. `bare`: the `data` array alone, `meta` moved to `X-*`
     * headers.
     */
    format?: FormatVariantXdiqbb;
    /**
     * `iso` (default, ISO-8601 UTC) or `unix` (integer epoch seconds) for `commence_time`,
     * `processed_at` and `last_update`. `standard` and `dutching` serve iso only: anything else is
     * 400.
     */
    dateFormat?: DateFormatVariantYtqjes;
    /**
     * The previous page's `meta.next_cursor` (or `X-Next-Cursor`). A cursor is bound to no account
     * and expires 300 s after it was issued: 400 `cursor expired: start again from the first page`;
     * any other shape 400 `cursor not recognised: start again from the first page`.
     */
    cursor?: string;
  };

  export class ListSportsError extends ApiError {
    declare readonly payload:
      | Declared<"error304", undefined>
      | Declared<"error429", Error429>
      | Declared<"error503", Error503>
      | Declared<"error4292", Error4292>
      | Declared<"v2Sports404ErrorListSports", V2Sports404ErrorListSports>
      | Declared<"error401", Error401>
      | Declared<"error400", Error400>
      | Declared<"error403", Error403>
      | Declared<"error502", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListSportsError> = [
      { on: 304, kind: "error304", decode: { kind: "empty" } },
      { on: 400, kind: "error429", decode: { kind: "json", schema: error429Schema } },
      { on: 401, kind: "error503", decode: { kind: "json", schema: error503Schema } },
      { on: 403, kind: "error4292", decode: { kind: "json", schema: error4292Schema } },
      {
        on: 404,
        kind: "v2Sports404ErrorListSports",
        decode: { kind: "json", schema: v2Sports404ErrorListSportsSchema },
      },
      { on: 429, kind: "error401", decode: { kind: "json", schema: error401Schema } },
      { on: 500, kind: "error400", decode: { kind: "json", schema: error400Schema } },
      { on: 503, kind: "error403", decode: { kind: "json", schema: error403Schema } },
      { on: 502, kind: "error502", decode: { kind: "empty" } },
    ];
  }
}
