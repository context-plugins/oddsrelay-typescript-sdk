import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { anyAuth } from "../core/auth/schemes.js";
import type { BinaryContent } from "../core/binary.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  bookmakersOnlyVariantByvjxxSchema,
  type BookmakersOnlyVariantByvjxx,
} from "../models/bookmakers-only-variant-byvjxx.js";
import {
  dateFormatGetHistoricalRawSchema,
  type DateFormatGetHistoricalRaw,
} from "../models/date-format-get-historical-raw.js";
import { error400Schema, type Error400 } from "../models/error400.js";
import { error401Schema, type Error401 } from "../models/error401.js";
import { error403Schema, type Error403 } from "../models/error403.js";
import { error4032Schema, type Error4032 } from "../models/error4032.js";
import { error429Schema, type Error429 } from "../models/error429.js";
import { error4292Schema, type Error4292 } from "../models/error4292.js";
import { error503Schema, type Error503 } from "../models/error503.js";
import {
  exchangesOnlyVariantOmqhuySchema,
  type ExchangesOnlyVariantOmqhuy,
} from "../models/exchanges-only-variant-omqhuy.js";
import { filesEnvelopeSchema, type FilesEnvelope } from "../models/files-envelope.js";
import { formatVariantXdiqbbSchema, type FormatVariantXdiqbb } from "../models/format-variant-xdiqbb.js";
import {
  includeLiquidityGetHistoricalRawSchema,
  type IncludeLiquidityGetHistoricalRaw,
} from "../models/include-liquidity-get-historical-raw.js";
import {
  oddsFormatVariantAcddzcSchema,
  type OddsFormatVariantAcddzc,
} from "../models/odds-format-variant-acddzc.js";
import { regionVariantVqsiroSchema, type RegionVariantVqsiro } from "../models/region-variant-vqsiro.js";
import {
  tierGetHistoricalFileSchema,
  type TierGetHistoricalFile,
} from "../models/tier-get-historical-file.js";
import {
  tierListHistoricalFilesSchema,
  type TierListHistoricalFiles,
} from "../models/tier-list-historical-files.js";
import {
  v2HistoricalClosingResponseSchema,
  type V2HistoricalClosingResponse,
} from "../models/unions/v2-historical-closing-response.js";
import {
  v2HistoricalEventsOddsResponseSchema,
  type V2HistoricalEventsOddsResponse,
} from "../models/unions/v2-historical-events-odds-response.js";
import {
  v2HistoricalOddsRawResponseSchema,
  type V2HistoricalOddsRawResponse,
} from "../models/unions/v2-historical-odds-raw-response.js";
import {
  v2HistoricalClosing404ErrorGetHistoricalClosingSchema,
  type V2HistoricalClosing404ErrorGetHistoricalClosing,
} from "../models/v2-historical-closing404-error-get-historical-closing.js";
import {
  v2HistoricalEventsOdds404ErrorGetHistoricalEventOddsSchema,
  type V2HistoricalEventsOdds404ErrorGetHistoricalEventOdds,
} from "../models/v2-historical-events-odds404-error-get-historical-event-odds.js";
import {
  v2HistoricalFilesFile404ErrorGetHistoricalFileSchema,
  type V2HistoricalFilesFile404ErrorGetHistoricalFile,
} from "../models/v2-historical-files-file404-error-get-historical-file.js";
import {
  v2HistoricalFiles404ErrorListHistoricalFilesSchema,
  type V2HistoricalFiles404ErrorListHistoricalFiles,
} from "../models/v2-historical-files404-error-list-historical-files.js";
import {
  v2HistoricalOddsRaw404ErrorGetHistoricalRawSchema,
  type V2HistoricalOddsRaw404ErrorGetHistoricalRaw,
} from "../models/v2-historical-odds-raw404-error-get-historical-raw.js";
import type { Servers } from "../servers.js";

/**
 * Historical odds, bookmakers and exchanges (`bookmakersOnly=true`: bookmakers alone): the board as
 * of any instant since 2026-10-17 (nothing before 2026-10-15 is ever served), event histories,
 * closing lines, bulk files. Released a UTC day at a time, the night after it (a later instant is
 * 400 `date_out_of_range` with `latest`). Priced in tokens by /v2/pricing `regions.uk.historical`
 * (an international region: its own `regions..historical` block). Each of the 20 international
 * codes is its own archive of its own venues: bookmakers, and in `ca` also STX (`stx_ca`, Ontario's
 * betting exchange, as /v2/odds/raw serves it there: its back prices under each market's key, its
 * lay prices under `_lay`; `bookmakersOnly=true` leaves it out, and a file's `bookmakers_only` says
 * whether the file holds its rows), recorded from 2026-11-16T05:50Z, the lane's first checkpoint
 * (its first day 2026-11-16: an instant before that day is 400 `date_out_of_range` with `earliest`
 * 2026-11-16T00:00:00.000Z, one inside it before the first checkpoint 404 `no_history`), `gr` from
 * its switch-on at 2026-11-16T18:19Z (a `gr` page asked for before it is empty, and free), with
 * uk's tiers, release lag and rules. Exchanges (Betfair Exchange, Smarkets and Matchbook) are
 * recorded from 2026-10-17 (the first whole day is 2026-10-18): each outcome's best back price,
 * best lay price and `available` (the stake at the best lay) — no ladder, no traded volume;
 * snapshots of an instant from 2026-11-06 17:53 UTC on also carry `back_available` (the stake at
 * the best back), change rows do not. BETDAQ, which closed on 2026-10-21, is in no answer. The bulk
 * files and the closing lines hold exchanges too (a file's `bookmakers_only` says whether it holds
 * bookmakers alone). The event `id` is the only safe join between a bulk file, a history reply and
 * the live routes: a file row's `sport_key` is the league recorded when the row was cut, a reply's
 * the league the id is served with, and the two can differ.
 */
export class HistoricalApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * getHistoricalClosing
   *
   * @remarks
   * For every event that started on the UTC day `date` in `sports` — matched against the event's
   * held `sport_key` (the key or its start), as on the snapshot route, and never against
   * `competition_key` or a sport name (`football` selects nothing, `soccer` all of soccer) —
   * (bookmakers and exchanges — `bookmakersOnly=true`: bookmakers alone; BETDAQ never): each
   * bookmaker's each outcome's line on the event's kick-off day (UTC) up to kick-off — when it was
   * first seen that day and its price then (`open_at`, `open_price`: 00:00 if it was already
   * listed; `first_seen` is the same instant), its last state before kick-off (`close_at`,
   * `close_price`), its `high` and `low` and how many times it moved (`moves`) over that day up to
   * kick-off, when it was `last_seen`, and whether it was still on the board after kick-off
   * (`inplay_seen`); `ord` numbers outcomes of one name in one market. Each event names itself as
   * the snapshot does (its held `sport_key`/`sport_title`, a race's `venue` — the proven course on
   * days before the archive recorded one — or a teamless event's `event_name`). Nested as the raw
   * board nests (event > bookmakers > markets > outcomes); paged by event (sport, kick-off, id), at
   * most 50 events a page. A day's closing lines are cut the night after it (the release lag).
   *
   * **Checks, in this order** (the live feed's own): the per-address shield, the key, the flood
   * cap, a suspended account, a browser key's website, the API version; `region` (uk or one
   * international code; outside the regions your key reads 403 `region_not_in_scope`), `historical`
   * in the key; the parameters (each one this route reads, once) and their values; the instant(s);
   * the venues (400 unknown, 403 outside your plan, 403 `exchange_history_unavailable` for any
   * exchange while exchange history is switched off; `bookmakersOnly=true` beside an exchange
   * filter is 400); your account's scope (403 with `valid`; a sport, market or venue left out is
   * the scope's list); `quote=true`; the price (402).
   *
   * **Price**: /v2/pricing `regions.uk.historical.closing` (an international `region`: its own
   * `regions..historical.closing`) tokens a page with events; a page with none, a 304 and
   * `quote=true` are free. Free closing: at the owner's setting /v2/pricing
   * `regions.uk.historical.free_closing_days` (N), closing lines from the last N complete UTC days
   * before the archive's newest day cost 0 on this route — off today (N is 0); the closing files
   * keep their price.
   *
   * @returns One page, or under `quote=true` the price.
   *
   * @throws {@link HistoricalApi.GetHistoricalClosingError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link OddsrelayError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHistoricalClosing(
    request: HistoricalApi.GetHistoricalClosingRequest,
    options?: RequestOptions,
  ): ApiPromise<V2HistoricalClosingResponse, HistoricalApi.GetHistoricalClosingError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/historical/closing"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.apiKeyHeader),
        pathParams: [],
        query: [
          { name: "date", value: request.date, schema: s.dateOnly() },
          { name: "sports", value: request.sports, schema: s.string() },
          {
            name: "region",
            value: request.region,
            schema: s.optional(s.lazy(() => regionVariantVqsiroSchema)),
          },
          { name: "bookmakers", value: request.bookmakers, schema: s.optional(s.string()) },
          { name: "exchanges", value: request.exchanges, schema: s.optional(s.string()) },
          { name: "markets", value: request.markets, schema: s.optional(s.string()) },
          {
            name: "exchangesOnly",
            value: request.exchangesOnly,
            schema: s.optional(s.lazy(() => exchangesOnlyVariantOmqhuySchema)),
          },
          {
            name: "bookmakersOnly",
            value: request.bookmakersOnly,
            schema: s.optional(s.lazy(() => bookmakersOnlyVariantByvjxxSchema)),
          },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 50) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
          { name: "quote", value: request.quote, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: v2HistoricalClosingResponseSchema },
        errorFactory: HistoricalApi.GetHistoricalClosingError,
      },
      options,
    );
  }

  /**
   * getHistoricalEventOdds
   *
   * @remarks
   * Every price change of one event from `from` to `to` (at most 24 hours), bookmakers and
   * exchanges (`bookmakersOnly=true`: bookmakers alone; BETDAQ never), as rows: first the event's
   * prices at `from`, then one row per outcome per board version it changed in, in time order. Ids
   * merged with the event are followed too (`meta.ids`). A recording gap is listed in `meta.gaps`.
   * Fold the rows in order to hold the event's prices at any instant of the window. Pages by
   * `cursor`, at most 5,000 rows a page (a page never splits a board version, so it can hold a few
   * more). THE RELEASE LAG: history is released a UTC day at a time, cut the night after the day;
   * the newest instant served is the archive's newest checkpoint's board version plus one hour, and
   * a later one is 400 `date_out_of_range` with `latest`.
   *
   * **Checks, in this order** (the live feed's own): the per-address shield, the key, the flood
   * cap, a suspended account, a browser key's website, the API version; `region` (uk or one
   * international code; outside the regions your key reads 403 `region_not_in_scope`), `historical`
   * in the key; the parameters (each one this route reads, once) and their values; the instant(s);
   * the venues (400 unknown, 403 outside your plan, 403 `exchange_history_unavailable` for any
   * exchange while exchange history is switched off; `bookmakersOnly=true` beside an exchange
   * filter is 400); your account's scope (403 with `valid`; a sport, market or venue left out is
   * the scope's list); `quote=true`; the price (402); the event's sport inside your account's scope
   * (403 `sport_not_in_plan`).
   *
   * **Price**: /v2/pricing `regions.uk.historical.event` (an international `region`: its own
   * `regions..historical.event`) tokens a page with rows; a page with none, a 304 and `quote=true`
   * are free.
   *
   * @returns The rows, or under `quote=true` the price.
   *
   * @throws {@link HistoricalApi.GetHistoricalEventOddsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link OddsrelayError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHistoricalEventOdds(
    request: HistoricalApi.GetHistoricalEventOddsRequest,
    options?: RequestOptions,
  ): ApiPromise<V2HistoricalEventsOddsResponse, HistoricalApi.GetHistoricalEventOddsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/historical/events/{id}/odds"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.apiKeyHeader),
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [
          { name: "from", value: request.from, schema: s.dateTime() },
          { name: "to", value: request.to, schema: s.optional(s.dateTime()) },
          {
            name: "region",
            value: request.region,
            schema: s.optional(s.lazy(() => regionVariantVqsiroSchema)),
          },
          {
            name: "oddsFormat",
            value: request.oddsFormat,
            schema: s.optional(s.lazy(() => oddsFormatVariantAcddzcSchema)),
          },
          { name: "bookmakers", value: request.bookmakers, schema: s.optional(s.string()) },
          { name: "exchanges", value: request.exchanges, schema: s.optional(s.string()) },
          { name: "markets", value: request.markets, schema: s.optional(s.string()) },
          {
            name: "exchangesOnly",
            value: request.exchangesOnly,
            schema: s.optional(s.lazy(() => exchangesOnlyVariantOmqhuySchema)),
          },
          {
            name: "bookmakersOnly",
            value: request.bookmakersOnly,
            schema: s.optional(s.lazy(() => bookmakersOnlyVariantByvjxxSchema)),
          },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 5000) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
          { name: "quote", value: request.quote, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: v2HistoricalEventsOddsResponseSchema },
        errorFactory: HistoricalApi.GetHistoricalEventOddsError,
      },
      options,
    );
  }

  /**
   * getHistoricalFile
   *
   * @remarks
   * The file's bytes, `application/gzip` (a gzip CSV: save it as it comes, do not decompress in
   * transit), with `Content-Disposition: attachment`; every bookmaker and exchange of its sport
   * (BETDAQ never; its listing's `bookmakers_only` says whether it holds bookmakers alone). A day
   * file never changes once cut, so it is sent with a long private cache, `Cache-Control: private,
   * max-age=86400, immutable` (a re-cut changes its `ETag`). A day before 2026-10-15 is 400
   * `date_out_of_range`; an unknown file 404 `not_found`. A day file holds every bookmaker and
   * market of its sport, so an account whose scope narrows `historical`, or whose plan names a
   * bookmaker list, is 403 `files_need_whole_scope` (contact OddsRelay to arrange files). THE
   * DOWNLOAD CAP: a download is sent at a capped rate, and only so many run at once for an account
   * and in all; one more is 429 `too_many_downloads` with `Retry-After`, answered at once (it never
   * waits): retry after that many seconds.
   *
   * **Price**: /v2/pricing `regions.uk.historical.file_per_mb` (an international `region`: its own
   * `regions..historical.file_per_mb`) tokens per started 1,000,000 bytes served (the listing's
   * `size`); `quote=true` prices it, free; a 304 is free.
   *
   * @returns The file (`application/gzip`, sent at the download cap's rate), or under `quote=true`
   * its price.
   *
   * @throws {@link HistoricalApi.GetHistoricalFileError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link OddsrelayError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHistoricalFile(
    request: HistoricalApi.GetHistoricalFileRequest,
    options?: RequestOptions,
  ): ApiPromise<BinaryContent, HistoricalApi.GetHistoricalFileError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/historical/files/{tier}/{sport}/{file}"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.apiKeyHeader),
        pathParams: [
          { name: "tier", value: request.tier, schema: tierGetHistoricalFileSchema },
          { name: "sport", value: request.sport, schema: s.string() },
          { name: "file", value: request.file, schema: s.string() },
        ],
        query: [
          {
            name: "region",
            value: request.region,
            schema: s.optional(s.lazy(() => regionVariantVqsiroSchema)),
          },
          { name: "quote", value: request.quote, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "binary", contentType: "application/octet-stream" },
        errorFactory: HistoricalApi.GetHistoricalFileError,
      },
      options,
    );
  }

  /**
   * getHistoricalRaw
   *
   * @remarks
   * `/v2/odds/raw` as it was served at `date`, bookmakers and exchanges (`bookmakersOnly=true`:
   * bookmakers alone; BETDAQ never): the same envelope and the same event objects, cut to `sports`
   * and paged the same way (by kick-off, then id; at most 250 events a page), plus `historical`,
   * `timestamp` (the board version used: the latest at or before `date`), `previous_timestamp`,
   * `next_timestamp` and `complete`. `sport_key`, `sport_title` and `competition_key` are the ones
   * the live feed served the event: its first league and competition, held for the event's life (an
   * event last served before 2026-11-13 12:45 UTC has none held: its league as recorded and
   * `competition_key` null). The `sports` filter selects on `sport_key` (the key or its start) and
   * the sport name (`football`), not on `competition_key` as the live feed's does: to get one
   * competition, ask its league's key and keep the events whose `competition_key` is the
   * competition's — the English Premier League is `sports=soccer_premier_league` (every league
   * named Premier League: 56 events at 2026-11-16T12:00:00Z, the 21 English ones with
   * `competition_key` `soccer_english_premier_league`), or `sports=soccer` for every league its
   * events were first served under. An event last served before 2026-11-13 12:45 UTC has
   * `competition_key` null. A race names its course (`venue`) as the live feed spells it; one
   * recorded before 2026-11-13 12:49 UTC carries it only where the archive proves it (23,035 of
   * 24,262 races 2026-10-15 to 2026-11-12; the rest carry no `venue`). `previous_ids` are the
   * merges known at that instant. Served gzip only. THE RELEASE LAG: history is released a UTC day
   * at a time, cut the night after the day; the newest instant served is the archive's newest
   * checkpoint's board version plus one hour, and a later one is 400 `date_out_of_range` with
   * `latest`.
   *
   * **Checks, in this order** (the live feed's own): the per-address shield, the key, the flood
   * cap, a suspended account, a browser key's website, the API version; `region` (uk or one
   * international code; outside the regions your key reads 403 `region_not_in_scope`), `historical`
   * in the key; the parameters (each one this route reads, once) and their values; the instant(s);
   * the venues (400 unknown, 403 outside your plan, 403 `exchange_history_unavailable` for any
   * exchange while exchange history is switched off; `bookmakersOnly=true` beside an exchange
   * filter is 400); your account's scope (403 with `valid`; a sport, market or venue left out is
   * the scope's list); `quote=true`; the price (402).
   *
   * **Price**: /v2/pricing `regions.uk.historical.snapshot` (an international `region`: its own
   * `regions..historical.snapshot`) tokens a page with events; a page with none, a 304 and
   * `quote=true` are free.
   *
   * @returns One page (envelope, or the `data` array under `format=bare`), or under `quote=true`
   * its price. Gzip.
   *
   * @throws {@link HistoricalApi.GetHistoricalRawError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link OddsrelayError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHistoricalRaw(
    request: HistoricalApi.GetHistoricalRawRequest,
    options?: RequestOptions,
  ): ApiPromise<V2HistoricalOddsRawResponse, HistoricalApi.GetHistoricalRawError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/historical/odds/raw"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.apiKeyHeader),
        pathParams: [],
        query: [
          { name: "date", value: request.date, schema: s.dateTime() },
          { name: "sports", value: request.sports, schema: s.string() },
          {
            name: "region",
            value: request.region,
            schema: s.optional(s.lazy(() => regionVariantVqsiroSchema)),
          },
          {
            name: "format",
            value: request.format,
            schema: s.optional(s.lazy(() => formatVariantXdiqbbSchema)),
          },
          {
            name: "oddsFormat",
            value: request.oddsFormat,
            schema: s.optional(s.lazy(() => oddsFormatVariantAcddzcSchema)),
          },
          {
            name: "dateFormat",
            value: request.dateFormat,
            schema: s.optional(s.lazy(() => dateFormatGetHistoricalRawSchema)),
          },
          { name: "bookmakers", value: request.bookmakers, schema: s.optional(s.string()) },
          { name: "exchanges", value: request.exchanges, schema: s.optional(s.string()) },
          { name: "markets", value: request.markets, schema: s.optional(s.string()) },
          { name: "eventIds", value: request.eventIds, schema: s.optional(s.string()) },
          {
            name: "exchangesOnly",
            value: request.exchangesOnly,
            schema: s.optional(s.lazy(() => exchangesOnlyVariantOmqhuySchema)),
          },
          {
            name: "bookmakersOnly",
            value: request.bookmakersOnly,
            schema: s.optional(s.lazy(() => bookmakersOnlyVariantByvjxxSchema)),
          },
          {
            name: "includeLiquidity",
            value: request.includeLiquidity,
            schema: s.optional(s.lazy(() => includeLiquidityGetHistoricalRawSchema)),
          },
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 250) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
          { name: "quote", value: request.quote, schema: s.optional(s.string()) },
        ],
        headers: [{ name: "Accept-Encoding", value: request.acceptEncoding, schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: v2HistoricalOddsRawResponseSchema },
        errorFactory: HistoricalApi.GetHistoricalRawError,
      },
      options,
    );
  }

  /**
   * listHistoricalFiles
   *
   * @remarks
   * Betfair's model: the archive cut into one gzip CSV per tier, sport and UTC day, every bookmaker
   * and exchange (BETDAQ never; each file's `bookmakers_only` says whether it holds bookmakers
   * alone) — `closing` (the closing lines), `60s` (the board as it stood at each whole minute) and
   * `changes` (every price change), cut the night after the day (the release lag); `5s` and `1s`
   * (the board as it stood at each 5-second mark or at each second) are cut by arrangement and
   * listed only where a file exists. Each CSV row names its event's `venue` (a race's course) and
   * `event_name` (a teamless event's name) in two columns after `op` (`changes`, `60s`, `5s`, `1s`)
   * or `inplay_seen` (`closing`), empty when the event has neither, from 2026-11-13 (event
   * identity); on 2026-11-13 itself a race carries its course only where it was recorded (from
   * 12:49 UTC, and not on a card listed earlier whose prices did not move after), and no day before
   * carries the columns: an archived file is never rewritten, and the JSON routes (snapshot, event
   * history, closing) serve every course the archive proves for those days. An `in_play` column,
   * where present, stays last. Lists each file with its size and its price; download it from its
   * `url`. Free. A day file holds every bookmaker and market of its sport, so an account whose
   * scope narrows `historical`, or whose plan names a bookmaker list, is 403
   * `files_need_whole_scope` (contact OddsRelay to arrange files).
   *
   * **Checks, in this order** (the live feed's own): the per-address shield, the key, the flood
   * cap, a suspended account, a browser key's website, the API version; `region` (uk or one
   * international code; outside the regions your key reads 403 `region_not_in_scope`), `historical`
   * in the key; the parameters (each one this route reads, once); your account's scope or your
   * plan's bookmaker list narrowing it (403 `files_need_whole_scope`); `tier`, then `from` and
   * `to`.
   *
   * @returns The listing.
   *
   * @throws {@link HistoricalApi.ListHistoricalFilesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link OddsrelayError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listHistoricalFiles(
    request: HistoricalApi.ListHistoricalFilesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<FilesEnvelope, HistoricalApi.ListHistoricalFilesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/historical/files"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.apiKeyHeader),
        pathParams: [],
        query: [
          {
            name: "tier",
            value: request.tier,
            schema: s.optional(s.lazy(() => tierListHistoricalFilesSchema)),
          },
          { name: "sports", value: request.sports, schema: s.optional(s.string()) },
          { name: "from", value: request.from, schema: s.optional(s.dateTime()) },
          { name: "to", value: request.to, schema: s.optional(s.dateTime()) },
          {
            name: "region",
            value: request.region,
            schema: s.optional(s.lazy(() => regionVariantVqsiroSchema)),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: filesEnvelopeSchema },
        errorFactory: HistoricalApi.ListHistoricalFilesError,
      },
      options,
    );
  }
}

export namespace HistoricalApi {
  export type GetHistoricalClosingRequest = {
    /**
     * A UTC day, `YYYY-MM-DD`, from 2026-10-15 (the recorded data starts 2026-10-17) to the day of
     * the archive's newest instant (a later day is 400 `date_out_of_range`, with `latest`): a day's
     * closing lines are cut the night after it.
     */
    date: string;
    /**
     * Comma list, up to 20: a sport key or the start of one (`soccer`, `soccer_premier_league`),
     * matched against each event's `sport_key`, never its `competition_key`; on the snapshot route
     * a sport name (`football`) too. Required (The Odds API's historical snapshots are per sport
     * too).
     */
    sports: string;
    /**
     * `uk`, the archive's own region (default), or one international code. Each of the 20
     * international codes is its own archive of its own venues: bookmakers, and in `ca` also STX
     * (`stx_ca`, Ontario's betting exchange, as /v2/odds/raw serves it there: its back prices under
     * each market's key, its lay prices under `<key>_lay`; `bookmakersOnly=true` leaves it out, and
     * a file's `bookmakers_only` says whether the file holds its rows), recorded from
     * 2026-11-16T05:50Z, the lane's first checkpoint (its first day 2026-11-16: an instant before
     * that day is 400 `date_out_of_range` with `earliest` 2026-11-16T00:00:00.000Z, one inside it
     * before the first checkpoint 404 `no_history`), `gr` from its switch-on at 2026-11-16T18:19Z
     * (a `gr` page asked for before it is empty, and free), with uk's tiers, release lag and rules.
     * Outside the regions your key reads: 403 `region_not_in_scope`; any other code is 404
     * `unknown_region`.
     */
    region?: RegionVariantVqsiro;
    /**
     * Comma list of bookmaker keys (`/v2/bookmakers`), up to 40; none = every bookmaker. An
     * exchange here is 400 naming `exchanges`.
     */
    bookmakers?: string;
    /**
     * Comma list of exchange keys (`/v2/bookmakers`), up to 4. While exchange history is switched
     * off, any exchange here is 403 `exchange_history_unavailable`; beside `bookmakersOnly=true` it
     * is 400.
     */
    exchanges?: string;
    /**
     * Comma list of raw's market keys (`h2h`, `over_under`, `handicap`, …; never the matched
     * boards' `totals`), up to 20: a key raw does not carry matches nothing, and venues and markets
     * outside it are left out.
     */
    markets?: string;
    /**
     * `true`: exchanges alone. While exchange history is switched off, `true` is 403
     * `exchange_history_unavailable`; beside `bookmakersOnly=true` it is 400.
     */
    exchangesOnly?: ExchangesOnlyVariantOmqhuy;
    /**
     * `true`: bookmakers alone, no exchange — the answer this route gave before exchanges were
     * added. Default `false` (bookmakers and exchanges; BETDAQ never). `true` or `false`, else 400;
     * `true` beside `exchanges` or `exchangesOnly=true` is 400.
     */
    bookmakersOnly?: BookmakersOnlyVariantByvjxx;
    /** Events per page, 1-50 (default 50): the page one price buys. @default 50 */
    limit?: number;
    /**
     * The previous page's `meta.next_cursor` (or `X-Next-Cursor`). A cursor is bound to no account
     * and expires 300 s after it was issued: 400 `cursor expired: start again from the first page`;
     * any other shape 400 `cursor not recognised: start again from the first page`.
     */
    cursor?: string;
    /**
     * `true` (also `1`, `yes`, `on`): price this exact request instead of serving it. 200 `{cost,
     * remaining, rate_card}`, free, every check before the price still applies; any other value is
     * an ordinary request.
     */
    quote?: string;
  };

  export const getHistoricalClosingRequestSchema: Schema<GetHistoricalClosingRequest> = s.lazySchema(() =>
    s.object<GetHistoricalClosingRequest>({
      date: s.dateOnly(),
      sports: s.string(),
      region: s.optional(s.lazy(() => regionVariantVqsiroSchema)),
      bookmakers: s.optional(s.string()),
      exchanges: s.optional(s.string()),
      markets: s.optional(s.string()),
      exchangesOnly: s.optional(s.lazy(() => exchangesOnlyVariantOmqhuySchema)),
      bookmakersOnly: s.optional(s.lazy(() => bookmakersOnlyVariantByvjxxSchema)),
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(50)), 50),
      cursor: s.optional(s.string()),
      quote: s.optional(s.string()),
    }),
  );

  export class GetHistoricalClosingError extends ApiError {
    declare readonly payload:
      | Declared<"error304", undefined>
      | Declared<"error429", Error429>
      | Declared<"error503", Error503>
      | Declared<"error4292", Error4292>
      | Declared<"error4032", Error4032>
      | Declared<
          "v2HistoricalClosing404ErrorGetHistoricalClosing",
          V2HistoricalClosing404ErrorGetHistoricalClosing
        >
      | Declared<"error401", Error401>
      | Declared<"error400", Error400>
      | Declared<"error403", Error403>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHistoricalClosingError> = [
      { on: 304, kind: "error304", decode: { kind: "empty" } },
      { on: 400, kind: "error429", decode: { kind: "json", schema: error429Schema } },
      { on: 401, kind: "error503", decode: { kind: "json", schema: error503Schema } },
      { on: 402, kind: "error4292", decode: { kind: "json", schema: error4292Schema } },
      { on: 403, kind: "error4032", decode: { kind: "json", schema: error4032Schema } },
      {
        on: 404,
        kind: "v2HistoricalClosing404ErrorGetHistoricalClosing",
        decode: { kind: "json", schema: v2HistoricalClosing404ErrorGetHistoricalClosingSchema },
      },
      { on: 429, kind: "error401", decode: { kind: "json", schema: error401Schema } },
      { on: 500, kind: "error400", decode: { kind: "json", schema: error400Schema } },
      { on: 503, kind: "error403", decode: { kind: "json", schema: error403Schema } },
    ];
  }

  export type GetHistoricalEventOddsRequest = {
    /** The event id (an id since merged away answers as its survivor). */
    id: string;
    /**
     * The window's start, ISO-8601 to the millisecond, from 2026-10-15T00:00:00Z (the recorded data
     * starts 2026-10-17T00:00:00Z) to the archive's newest instant.
     */
    from: Date;
    /**
     * The window's end (default: `from` + 24 h, or the archive's newest instant if that is
     * earlier). At most 24 hours after `from`, and never after the archive's newest instant (400
     * `date_out_of_range`, with `latest`).
     */
    to?: Date;
    /**
     * `uk`, the archive's own region (default), or one international code. Each of the 20
     * international codes is its own archive of its own venues: bookmakers, and in `ca` also STX
     * (`stx_ca`, Ontario's betting exchange, as /v2/odds/raw serves it there: its back prices under
     * each market's key, its lay prices under `<key>_lay`; `bookmakersOnly=true` leaves it out, and
     * a file's `bookmakers_only` says whether the file holds its rows), recorded from
     * 2026-11-16T05:50Z, the lane's first checkpoint (its first day 2026-11-16: an instant before
     * that day is 400 `date_out_of_range` with `earliest` 2026-11-16T00:00:00.000Z, one inside it
     * before the first checkpoint 404 `no_history`), `gr` from its switch-on at 2026-11-16T18:19Z
     * (a `gr` page asked for before it is empty, and free), with uk's tiers, release lag and rules.
     * Outside the regions your key reads: 403 `region_not_in_scope`; any other code is 404
     * `unknown_region`.
     */
    region?: RegionVariantVqsiro;
    /**
     * `decimal` (default) or `american` (a signed integer; null for a price at or below 1.0).
     * `standard` and `dutching` serve decimal only: anything else is 400.
     */
    oddsFormat?: OddsFormatVariantAcddzc;
    /**
     * Comma list of bookmaker keys (`/v2/bookmakers`), up to 40; none = every bookmaker. An
     * exchange here is 400 naming `exchanges`.
     */
    bookmakers?: string;
    /**
     * Comma list of exchange keys (`/v2/bookmakers`), up to 4. While exchange history is switched
     * off, any exchange here is 403 `exchange_history_unavailable`; beside `bookmakersOnly=true` it
     * is 400.
     */
    exchanges?: string;
    /**
     * Comma list of raw's market keys (`h2h`, `over_under`, `handicap`, …; never the matched
     * boards' `totals`), up to 20: a key raw does not carry matches nothing, and venues and markets
     * outside it are left out.
     */
    markets?: string;
    /**
     * `true`: exchanges alone. While exchange history is switched off, `true` is 403
     * `exchange_history_unavailable`; beside `bookmakersOnly=true` it is 400.
     */
    exchangesOnly?: ExchangesOnlyVariantOmqhuy;
    /**
     * `true`: bookmakers alone, no exchange — the answer this route gave before exchanges were
     * added. Default `false` (bookmakers and exchanges; BETDAQ never). `true` or `false`, else 400;
     * `true` beside `exchanges` or `exchangesOnly=true` is 400.
     */
    bookmakersOnly?: BookmakersOnlyVariantByvjxx;
    /**
     * Rows per page, 1-5000 (default 5000): the page one price buys. A page never splits one board
     * version, so it can hold a few more.
     *
     * @default 5000
     */
    limit?: number;
    /**
     * The previous page's `meta.next_cursor` (or `X-Next-Cursor`). A cursor is bound to no account
     * and expires 300 s after it was issued: 400 `cursor expired: start again from the first page`;
     * any other shape 400 `cursor not recognised: start again from the first page`.
     */
    cursor?: string;
    /**
     * `true` (also `1`, `yes`, `on`): price this exact request instead of serving it. 200 `{cost,
     * remaining, rate_card}`, free, every check before the price still applies; any other value is
     * an ordinary request.
     */
    quote?: string;
  };

  export const getHistoricalEventOddsRequestSchema: Schema<GetHistoricalEventOddsRequest> = s.lazySchema(() =>
    s.object<GetHistoricalEventOddsRequest>({
      id: s.string(),
      from: s.dateTime(),
      to: s.optional(s.dateTime()),
      region: s.optional(s.lazy(() => regionVariantVqsiroSchema)),
      oddsFormat: s.optional(s.lazy(() => oddsFormatVariantAcddzcSchema)),
      bookmakers: s.optional(s.string()),
      exchanges: s.optional(s.string()),
      markets: s.optional(s.string()),
      exchangesOnly: s.optional(s.lazy(() => exchangesOnlyVariantOmqhuySchema)),
      bookmakersOnly: s.optional(s.lazy(() => bookmakersOnlyVariantByvjxxSchema)),
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(5000)), 5000),
      cursor: s.optional(s.string()),
      quote: s.optional(s.string()),
    }),
  );

  export class GetHistoricalEventOddsError extends ApiError {
    declare readonly payload:
      | Declared<"error304", undefined>
      | Declared<"error429", Error429>
      | Declared<"error503", Error503>
      | Declared<"error4292", Error4292>
      | Declared<"error4032", Error4032>
      | Declared<
          "v2HistoricalEventsOdds404ErrorGetHistoricalEventOdds",
          V2HistoricalEventsOdds404ErrorGetHistoricalEventOdds
        >
      | Declared<"error401", Error401>
      | Declared<"error400", Error400>
      | Declared<"error403", Error403>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHistoricalEventOddsError> = [
      { on: 304, kind: "error304", decode: { kind: "empty" } },
      { on: 400, kind: "error429", decode: { kind: "json", schema: error429Schema } },
      { on: 401, kind: "error503", decode: { kind: "json", schema: error503Schema } },
      { on: 402, kind: "error4292", decode: { kind: "json", schema: error4292Schema } },
      { on: 403, kind: "error4032", decode: { kind: "json", schema: error4032Schema } },
      {
        on: 404,
        kind: "v2HistoricalEventsOdds404ErrorGetHistoricalEventOdds",
        decode: { kind: "json", schema: v2HistoricalEventsOdds404ErrorGetHistoricalEventOddsSchema },
      },
      { on: 429, kind: "error401", decode: { kind: "json", schema: error401Schema } },
      { on: 500, kind: "error400", decode: { kind: "json", schema: error400Schema } },
      { on: 503, kind: "error403", decode: { kind: "json", schema: error403Schema } },
    ];
  }

  export type GetHistoricalFileRequest = {
    /** `closing`, `60s` and `changes` nightly; `5s` and `1s` where cut by arrangement. */
    tier: TierGetHistoricalFile;
    sport: string;
    file: string;
    /**
     * `uk`, the archive's own region (default), or one international code. Each of the 20
     * international codes is its own archive of its own venues: bookmakers, and in `ca` also STX
     * (`stx_ca`, Ontario's betting exchange, as /v2/odds/raw serves it there: its back prices under
     * each market's key, its lay prices under `<key>_lay`; `bookmakersOnly=true` leaves it out, and
     * a file's `bookmakers_only` says whether the file holds its rows), recorded from
     * 2026-11-16T05:50Z, the lane's first checkpoint (its first day 2026-11-16: an instant before
     * that day is 400 `date_out_of_range` with `earliest` 2026-11-16T00:00:00.000Z, one inside it
     * before the first checkpoint 404 `no_history`), `gr` from its switch-on at 2026-11-16T18:19Z
     * (a `gr` page asked for before it is empty, and free), with uk's tiers, release lag and rules.
     * Outside the regions your key reads: 403 `region_not_in_scope`; any other code is 404
     * `unknown_region`.
     */
    region?: RegionVariantVqsiro;
    /**
     * `true` (also `1`, `yes`, `on`): price this exact request instead of serving it. 200 `{cost,
     * remaining, rate_card}`, free, every check before the price still applies; any other value is
     * an ordinary request.
     */
    quote?: string;
  };

  export const getHistoricalFileRequestSchema: Schema<GetHistoricalFileRequest> = s.lazySchema(() =>
    s.object<GetHistoricalFileRequest>({
      tier: tierGetHistoricalFileSchema,
      sport: s.string(),
      file: s.string().check(s.pattern("^[0-9]{4}-[0-9]{2}-[0-9]{2}\\.csv\\.gz$")),
      region: s.optional(s.lazy(() => regionVariantVqsiroSchema)),
      quote: s.optional(s.string()),
    }),
  );

  export class GetHistoricalFileError extends ApiError {
    declare readonly payload:
      | Declared<"error304", undefined>
      | Declared<"error429", Error429>
      | Declared<"error503", Error503>
      | Declared<"error4292", Error4292>
      | Declared<"error4032", Error4032>
      | Declared<
          "v2HistoricalFilesFile404ErrorGetHistoricalFile",
          V2HistoricalFilesFile404ErrorGetHistoricalFile
        >
      | Declared<"error401", Error401>
      | Declared<"error400", Error400>
      | Declared<"error403", Error403>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHistoricalFileError> = [
      { on: 304, kind: "error304", decode: { kind: "empty" } },
      { on: 400, kind: "error429", decode: { kind: "json", schema: error429Schema } },
      { on: 401, kind: "error503", decode: { kind: "json", schema: error503Schema } },
      { on: 402, kind: "error4292", decode: { kind: "json", schema: error4292Schema } },
      { on: 403, kind: "error4032", decode: { kind: "json", schema: error4032Schema } },
      {
        on: 404,
        kind: "v2HistoricalFilesFile404ErrorGetHistoricalFile",
        decode: { kind: "json", schema: v2HistoricalFilesFile404ErrorGetHistoricalFileSchema },
      },
      { on: 429, kind: "error401", decode: { kind: "json", schema: error401Schema } },
      { on: 500, kind: "error400", decode: { kind: "json", schema: error400Schema } },
      { on: 503, kind: "error403", decode: { kind: "json", schema: error403Schema } },
    ];
  }

  export type GetHistoricalRawRequest = {
    /**
     * The instant, ISO-8601 to the millisecond (`Z` or an offset; a naive value is UTC). The board
     * served is the board version at or before it. From 2026-10-15T00:00:00Z (the recorded data
     * starts 2026-10-17T00:00:00Z: earlier is 404 `no_history`) to the archive's newest instant —
     * its newest checkpoint's board version plus one hour (checkpoints are cut nightly for the
     * previous UTC day), else 400 `date_out_of_range` (with `earliest` and `latest`). Send a
     * reply's `next_timestamp` or `previous_timestamp` back as `date` to step version by version.
     */
    date: Date;
    /**
     * Comma list, up to 20: a sport key or the start of one (`soccer`, `soccer_premier_league`),
     * matched against each event's `sport_key`, never its `competition_key`; on the snapshot route
     * a sport name (`football`) too. Required (The Odds API's historical snapshots are per sport
     * too).
     */
    sports: string;
    /**
     * `uk`, the archive's own region (default), or one international code. Each of the 20
     * international codes is its own archive of its own venues: bookmakers, and in `ca` also STX
     * (`stx_ca`, Ontario's betting exchange, as /v2/odds/raw serves it there: its back prices under
     * each market's key, its lay prices under `<key>_lay`; `bookmakersOnly=true` leaves it out, and
     * a file's `bookmakers_only` says whether the file holds its rows), recorded from
     * 2026-11-16T05:50Z, the lane's first checkpoint (its first day 2026-11-16: an instant before
     * that day is 400 `date_out_of_range` with `earliest` 2026-11-16T00:00:00.000Z, one inside it
     * before the first checkpoint 404 `no_history`), `gr` from its switch-on at 2026-11-16T18:19Z
     * (a `gr` page asked for before it is empty, and free), with uk's tiers, release lag and rules.
     * Outside the regions your key reads: 403 `region_not_in_scope`; any other code is 404
     * `unknown_region`.
     */
    region?: RegionVariantVqsiro;
    /**
     * `envelope` (default): `{meta, data}`. `bare`: the `data` array alone, `meta` moved to `X-*`
     * headers.
     */
    format?: FormatVariantXdiqbb;
    /**
     * `decimal` (default) or `american` (a signed integer; null for a price at or below 1.0).
     * `standard` and `dutching` serve decimal only: anything else is 400.
     */
    oddsFormat?: OddsFormatVariantAcddzc;
    /**
     * `iso` (default, ISO-8601 UTC) or `unix` (integer epoch seconds) for `commence_time`,
     * `processed_at`, `last_update`, and raw's `meta.removed_since` and `meta.removed[].at`.
     * `standard` and `dutching` serve iso only: anything else is 400.
     */
    dateFormat?: DateFormatGetHistoricalRaw;
    /**
     * Comma list of bookmaker keys (`/v2/bookmakers`), up to 40; none = every bookmaker. An
     * exchange here is 400 naming `exchanges`.
     */
    bookmakers?: string;
    /**
     * Comma list of exchange keys (`/v2/bookmakers`), up to 4. While exchange history is switched
     * off, any exchange here is 403 `exchange_history_unavailable`; beside `bookmakersOnly=true` it
     * is 400.
     */
    exchanges?: string;
    /**
     * Comma list of raw's market keys (`h2h`, `over_under`, `handicap`, …; never the matched
     * boards' `totals`), up to 20: a key raw does not carry matches nothing, and venues and markets
     * outside it are left out.
     */
    markets?: string;
    /** Comma list of event ids, up to 50; an id merged away by then answers as its survivor. */
    eventIds?: string;
    /**
     * `true`: exchanges alone. While exchange history is switched off, `true` is 403
     * `exchange_history_unavailable`; beside `bookmakersOnly=true` it is 400.
     */
    exchangesOnly?: ExchangesOnlyVariantOmqhuy;
    /**
     * `true`: bookmakers alone, no exchange — the answer this route gave before exchanges were
     * added. Default `false` (bookmakers and exchanges; BETDAQ never). `true` or `false`, else 400;
     * `true` beside `exchanges` or `exchangesOnly=true` is 400.
     */
    bookmakersOnly?: BookmakersOnlyVariantByvjxx;
    /**
     * `false`: leave out an exchange's stakes, `available` beside its `lay_price` and
     * `back_available` beside its back price. Default `true`. `true` or `false`, else 400.
     */
    includeLiquidity?: IncludeLiquidityGetHistoricalRaw;
    /** Events per page, 1-250 (default and maximum 250): the page one price buys. @default 250 */
    limit?: number;
    /**
     * The previous page's `meta.next_cursor` (or `X-Next-Cursor`). A cursor is bound to no account
     * and expires 300 s after it was issued: 400 `cursor expired: start again from the first page`;
     * any other shape 400 `cursor not recognised: start again from the first page`.
     */
    cursor?: string;
    /**
     * `true` (also `1`, `yes`, `on`): price this exact request instead of serving it. 200 `{cost,
     * remaining, rate_card}`, free, every check before the price still applies; any other value is
     * an ordinary request.
     */
    quote?: string;
    /**
     * Send `gzip`; with curl, `--compressed` sends it and decompresses the reply. The raw board
     * answers a request that refuses gzip (`identity` alone, as Python's `urllib` sends by default,
     * or `gzip;q=0` or `*;q=0`) with 400 `bad_request`, message `add Accept-Encoding: gzip; with
     * curl use --compressed`.
     */
    acceptEncoding: string;
  };

  export const getHistoricalRawRequestSchema: Schema<GetHistoricalRawRequest> = s.lazySchema(() =>
    s.object<GetHistoricalRawRequest>({
      date: s.dateTime(),
      sports: s.string(),
      region: s.optional(s.lazy(() => regionVariantVqsiroSchema)),
      format: s.optional(s.lazy(() => formatVariantXdiqbbSchema)),
      oddsFormat: s.optional(s.lazy(() => oddsFormatVariantAcddzcSchema)),
      dateFormat: s.optional(s.lazy(() => dateFormatGetHistoricalRawSchema)),
      bookmakers: s.optional(s.string()),
      exchanges: s.optional(s.string()),
      markets: s.optional(s.string()),
      eventIds: s.optional(s.string()),
      exchangesOnly: s.optional(s.lazy(() => exchangesOnlyVariantOmqhuySchema)),
      bookmakersOnly: s.optional(s.lazy(() => bookmakersOnlyVariantByvjxxSchema)),
      includeLiquidity: s.optional(s.lazy(() => includeLiquidityGetHistoricalRawSchema)),
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(250)), 250),
      cursor: s.optional(s.string()),
      quote: s.optional(s.string()),
      acceptEncoding: s.string(),
    }),
  );

  export class GetHistoricalRawError extends ApiError {
    declare readonly payload:
      | Declared<"error304", undefined>
      | Declared<"error429", Error429>
      | Declared<"error503", Error503>
      | Declared<"error4292", Error4292>
      | Declared<"error4032", Error4032>
      | Declared<"v2HistoricalOddsRaw404ErrorGetHistoricalRaw", V2HistoricalOddsRaw404ErrorGetHistoricalRaw>
      | Declared<"error401", Error401>
      | Declared<"error400", Error400>
      | Declared<"error403", Error403>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHistoricalRawError> = [
      { on: 304, kind: "error304", decode: { kind: "empty" } },
      { on: 400, kind: "error429", decode: { kind: "json", schema: error429Schema } },
      { on: 401, kind: "error503", decode: { kind: "json", schema: error503Schema } },
      { on: 402, kind: "error4292", decode: { kind: "json", schema: error4292Schema } },
      { on: 403, kind: "error4032", decode: { kind: "json", schema: error4032Schema } },
      {
        on: 404,
        kind: "v2HistoricalOddsRaw404ErrorGetHistoricalRaw",
        decode: { kind: "json", schema: v2HistoricalOddsRaw404ErrorGetHistoricalRawSchema },
      },
      { on: 429, kind: "error401", decode: { kind: "json", schema: error401Schema } },
      { on: 500, kind: "error400", decode: { kind: "json", schema: error400Schema } },
      { on: 503, kind: "error403", decode: { kind: "json", schema: error403Schema } },
    ];
  }

  export type ListHistoricalFilesRequest = {
    /**
     * `closing`, `60s`, `5s`, `1s` or `changes`; none = every tier. `closing`, `60s` and `changes`
     * are cut nightly; `5s` and `1s` by arrangement, listed only where a file exists.
     */
    tier?: TierListHistoricalFiles;
    /** Comma list: sport directories a value prefixes (or that prefix it). */
    sports?: string;
    /** Files of this UTC day or later (an ISO-8601 instant). */
    from?: Date;
    /** Files of this UTC day or earlier (an ISO-8601 instant). */
    to?: Date;
    /**
     * `uk`, the archive's own region (default), or one international code. Each of the 20
     * international codes is its own archive of its own venues: bookmakers, and in `ca` also STX
     * (`stx_ca`, Ontario's betting exchange, as /v2/odds/raw serves it there: its back prices under
     * each market's key, its lay prices under `<key>_lay`; `bookmakersOnly=true` leaves it out, and
     * a file's `bookmakers_only` says whether the file holds its rows), recorded from
     * 2026-11-16T05:50Z, the lane's first checkpoint (its first day 2026-11-16: an instant before
     * that day is 400 `date_out_of_range` with `earliest` 2026-11-16T00:00:00.000Z, one inside it
     * before the first checkpoint 404 `no_history`), `gr` from its switch-on at 2026-11-16T18:19Z
     * (a `gr` page asked for before it is empty, and free), with uk's tiers, release lag and rules.
     * Outside the regions your key reads: 403 `region_not_in_scope`; any other code is 404
     * `unknown_region`.
     */
    region?: RegionVariantVqsiro;
  };

  export class ListHistoricalFilesError extends ApiError {
    declare readonly payload:
      | Declared<"error304", undefined>
      | Declared<"error429", Error429>
      | Declared<"error503", Error503>
      | Declared<"error4032", Error4032>
      | Declared<"v2HistoricalFiles404ErrorListHistoricalFiles", V2HistoricalFiles404ErrorListHistoricalFiles>
      | Declared<"error401", Error401>
      | Declared<"error400", Error400>
      | Declared<"error403", Error403>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListHistoricalFilesError> = [
      { on: 304, kind: "error304", decode: { kind: "empty" } },
      { on: 400, kind: "error429", decode: { kind: "json", schema: error429Schema } },
      { on: 401, kind: "error503", decode: { kind: "json", schema: error503Schema } },
      { on: 403, kind: "error4032", decode: { kind: "json", schema: error4032Schema } },
      {
        on: 404,
        kind: "v2HistoricalFiles404ErrorListHistoricalFiles",
        decode: { kind: "json", schema: v2HistoricalFiles404ErrorListHistoricalFilesSchema },
      },
      { on: 429, kind: "error401", decode: { kind: "json", schema: error401Schema } },
      { on: 500, kind: "error400", decode: { kind: "json", schema: error400Schema } },
      { on: 503, kind: "error403", decode: { kind: "json", schema: error403Schema } },
    ];
  }
}
