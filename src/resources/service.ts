import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { anyAuth, noneAuth, orAnonymous } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import { error400Schema, type Error400 } from "../models/error400.js";
import { error401Schema, type Error401 } from "../models/error401.js";
import { error403Schema, type Error403 } from "../models/error403.js";
import { error4032Schema, type Error4032 } from "../models/error4032.js";
import { error4042Schema, type Error4042 } from "../models/error4042.js";
import { error429Schema, type Error429 } from "../models/error429.js";
import { error4292Schema, type Error4292 } from "../models/error4292.js";
import { error500ErrorSchema, type Error500Error } from "../models/error500-error.js";
import { error503Schema, type Error503 } from "../models/error503.js";
import { healthSchema, type Health } from "../models/health.js";
import { spotlightInternalSchema, type Spotlight } from "../models/spotlight.js";
import { status2Schema, type Status2 } from "../models/status2.js";
import { v2CoverageResponseSchema, type V2CoverageResponse } from "../models/unions/v2-coverage-response.js";
import {
  v2Spotlight400ErrorGetSpotlightSchema,
  type V2Spotlight400ErrorGetSpotlight,
} from "../models/v2-spotlight400-error-get-spotlight.js";
import type { Servers } from "../servers.js";

/**
 * Coverage, status, health, liveness and this document.
 */
export class Service {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * getCoverage
   *
   * @remarks
   * One document per region, in two views. **Keyless** (no `Authorization` and no `x-api-key`
   * header): per product, each (venue, sport) `live` or `interrupted_24h`, no counts and no times,
   * then `markets`: per product, the market keys it carries, each one a value its `markets` filter
   * takes now; the per-address shield only; `Cache-Control: public, max-age=60` and `Vary:
   * Authorization, X-Api-Key, Accept-Encoding` on a 200; `Access-Control-Allow-Origin: *` on every
   * reply, refusals and errors included. **Keyed** (either header present, even empty: an invalid
   * key is 401): your key's products the region serves, venues with rows now, their `events` and
   * `last_seen`; on an account with a scope, only its products and, per product, the venues and
   * sports it admits (markets are not applied: the document has no market grain; a scope that
   * cannot be applied is 503 `temporarily_unavailable`); free; the flood cap applies. Both:
   * `region` missing means `uk`, gzip over 1 kB unless refused, 503 until the first document is
   * built.
   *
   * @returns The keyless summary, or the keyed document.
   *
   * @throws {@link Service.GetCoverageError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link OddsrelayError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCoverage(
    request: Service.GetCoverageRequest = {},
    options?: RequestOptions,
  ): ApiPromise<V2CoverageResponse, Service.GetCoverageError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/coverage"),
        auth: orAnonymous(anyAuth(this.#auth.bearerAuth, this.#auth.apiKeyHeader)),
        pathParams: [],
        query: [{ name: "region", value: request.region, schema: s.optional(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: v2CoverageResponseSchema },
        errorFactory: Service.GetCoverageError,
      },
      options,
    );
  }

  /**
   * getHealth
   *
   * @remarks
   * Each board's `processed_at`, odds age (`age_s`) and event `count`, and a verdict: `degraded`
   * when a board is past the age bound or cannot be served. Always HTTP 200 whatever the verdict.
   * Free. Plain JSON.
   *
   * @returns The boards.
   *
   * @throws {@link Service.GetHealthError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link OddsrelayError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getHealth(options?: RequestOptions): ApiPromise<Health, Service.GetHealthError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/health"),
        auth: anyAuth(this.#auth.bearerAuth, this.#auth.apiKeyHeader),
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: healthSchema },
        errorFactory: Service.GetHealthError,
      },
      options,
    );
  }

  /**
   * getLiveness
   *
   * @remarks
   * Is the service up. KEYLESS and before every other check. `text/plain`, `Cache-Control:
   * no-store`: the first line is `ok` (200) or `warming` (503), then how many boards can be served
   * and any that cannot. Liveness only: board freshness is `/v2/health` and `/v2/status`.
   *
   * @returns Up.
   *
   * @throws {@link Service.GetLivenessError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link OddsrelayError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getLiveness(options?: RequestOptions): ApiPromise<string, Service.GetLivenessError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/healthz"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "text", schema: s.string() },
        errorFactory: Service.GetLivenessError,
      },
      options,
    );
  }

  /**
   * getOpenApi
   *
   * @remarks
   * This OpenAPI document. KEYLESS: the per-address shield only, a key header is ignored, no token
   * is spent. `ETag` is its SHA-256 (`-gz` on the gzip copy); 304 on a match; gzip unless refused;
   * `Cache-Control: public, max-age=300`; `Access-Control-Allow-Origin: *` on every reply, refusals
   * and errors included. Takes no parameters.
   *
   * @returns This document.
   *
   * @throws {@link Service.GetOpenApiError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link OddsrelayError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getOpenApi(options?: RequestOptions): ApiPromise<Record<string, unknown>, Service.GetOpenApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/openapi.json"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Service.GetOpenApiError,
      },
      options,
    );
  }

  /**
   * getSpotlight
   *
   * @remarks
   * THE OddsRelay HOME PAGE'S DISPLAY ROUTE, NOT FOR INTEGRATION: build on the matched boards. One
   * live football arbitrage and five back/lay pairs, worked out from the `dutching` and `standard`
   * boards. Each arb leg, and each pair's `back` and `lay`, carries `link`: that venue's page for
   * the event as the board carries it, https only, left out where the board has none; no other
   * field holds a link. `arb`: football `h2h` only, kick-off at least 10 minutes away, one dutch's
   * back legs covering the home team, `Draw` and the away team once each at three different
   * bookmakers, rated 100 lay, at most 125 % and still winning after the exchange's commission (5 %
   * on `betfair_exchange`, 2 % on any other: back × (1 − c) > lay − c), else that outcome shows
   * none; at most one per event, the five with the highest 100 × back ÷ lay, best first; [] when
   * none passes. `selection` is the outcome's name with its line when the name lacks it (`Over
   * 2.5`); a racing pair carries `venue` in place of the teams. `generated_at` is the older board's
   * `processed_at`: the data's age (the reply's own time when no board is held). While boards warm
   * it answers `arb` null and `pairs` [] in a 200. KEYLESS: the per-address shield only, a key
   * header is ignored, no token is spent. `Cache-Control: public, max-age=10`; `ETag` the content
   * label, 304 on a match; `Access-Control-Allow-Origin: *` on every reply, refusals and errors
   * included. Plain JSON (never gzip).
   *
   * @returns The selection.
   *
   * @throws {@link Service.GetSpotlightError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link OddsrelayError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getSpotlight(
    request: Service.GetSpotlightRequest = {},
    options?: RequestOptions,
  ): ApiPromise<Spotlight, Service.GetSpotlightError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/spotlight"),
        auth: noneAuth,
        pathParams: [],
        query: [{ name: "region", value: request.region, schema: s.optional(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: spotlightInternalSchema },
        errorFactory: Service.GetSpotlightError,
      },
      options,
    );
  }

  /**
   * getStatus
   *
   * @remarks
   * Per product the region serves: `ok`, `slow` or `stale`, judged on each board's odds age (not
   * servable or not held is `stale`). While boards warm every product reads `stale` in a 200.
   * KEYLESS: the per-address shield only, a key header is ignored, no token is spent.
   * `Cache-Control: public, max-age=10` on a 200; `Access-Control-Allow-Origin: *` on every reply,
   * refusals and errors included. Plain JSON (never gzip).
   *
   * @returns The status.
   *
   * @throws {@link Service.GetStatusError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link OddsrelayError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getStatus(
    request: Service.GetStatusRequest = {},
    options?: RequestOptions,
  ): ApiPromise<Status2, Service.GetStatusError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v2/status"),
        auth: noneAuth,
        pathParams: [],
        query: [{ name: "region", value: request.region, schema: s.optional(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: status2Schema },
        errorFactory: Service.GetStatusError,
      },
      options,
    );
  }
}

export namespace Service {
  export type GetCoverageRequest = {
    /**
     * ONE lowercase region code (`/v2/regions` lists yours). Missing means `uk`: on a data route
     * only when your key covers `uk`, else 400 `region_required` naming a code your key has; on
     * discovery and keyless routes always. A comma list, the parameter sent twice or an uppercase
     * code is 400 `bad_request`; an unknown code, or one with no live bookmaker here, is 404
     * `unknown_region`.
     */
    region?: string;
  };

  export class GetCoverageError extends ApiError {
    declare readonly payload:
      | Declared<"error400", Error400>
      | Declared<"error401", Error401>
      | Declared<"error403", Error403>
      | Declared<"error4292", Error4292>
      | Declared<"error429", Error429>
      | Declared<"error500Error", Error500Error>
      | Declared<"error503", Error503>
      | Declared<"error502", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCoverageError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: error400Schema } },
      { on: 401, kind: "error401", decode: { kind: "json", schema: error401Schema } },
      { on: 403, kind: "error403", decode: { kind: "json", schema: error403Schema } },
      { on: 404, kind: "error4292", decode: { kind: "json", schema: error4292Schema } },
      { on: 429, kind: "error429", decode: { kind: "json", schema: error429Schema } },
      { on: 500, kind: "error500Error", decode: { kind: "json", schema: error500ErrorSchema } },
      { on: 503, kind: "error503", decode: { kind: "json", schema: error503Schema } },
      { on: 502, kind: "error502", decode: { kind: "empty" } },
    ];
  }

  export class GetHealthError extends ApiError {
    declare readonly payload:
      | Declared<"error400", Error400>
      | Declared<"error401", Error401>
      | Declared<"error403", Error403>
      | Declared<"error429", Error429>
      | Declared<"error500Error", Error500Error>
      | Declared<"error503", Error503>
      | Declared<"error502", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetHealthError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: error400Schema } },
      { on: 401, kind: "error401", decode: { kind: "json", schema: error401Schema } },
      { on: 403, kind: "error403", decode: { kind: "json", schema: error403Schema } },
      { on: 429, kind: "error429", decode: { kind: "json", schema: error429Schema } },
      { on: 500, kind: "error500Error", decode: { kind: "json", schema: error500ErrorSchema } },
      { on: 503, kind: "error503", decode: { kind: "json", schema: error503Schema } },
      { on: 502, kind: "error502", decode: { kind: "empty" } },
    ];
  }

  export class GetLivenessError extends ApiError {
    declare readonly payload: Declared<"error503", string> | Declared<"error502", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetLivenessError> = [
      { on: 503, kind: "error503", decode: { kind: "text", schema: s.string() } },
      { on: 502, kind: "error502", decode: { kind: "empty" } },
    ];
  }

  export class GetOpenApiError extends ApiError {
    declare readonly payload:
      | Declared<"error304", undefined>
      | Declared<"error400", Error400>
      | Declared<"error429", Error429>
      | Declared<"error500Error", Error500Error>
      | Declared<"error502", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetOpenApiError> = [
      { on: 304, kind: "error304", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "json", schema: error400Schema } },
      { on: 429, kind: "error429", decode: { kind: "json", schema: error429Schema } },
      { on: 500, kind: "error500Error", decode: { kind: "json", schema: error500ErrorSchema } },
      { on: 502, kind: "error502", decode: { kind: "empty" } },
    ];
  }

  export type GetSpotlightRequest = {
    /**
     * ONE lowercase region code (`/v2/regions` lists yours). Missing means `uk`: on a data route
     * only when your key covers `uk`, else 400 `region_required` naming your account's home region
     * or another code your key reads; on discovery and keyless routes always. A comma list is 400
     * `bad_request` on every route but `/v2/odds/raw` (which reads a list of international codes as
     * one board: see its `region`); the parameter sent twice or an uppercase code is 400
     * `bad_request` on every route; an unknown code, or one with no live bookmaker here, is 404
     * `unknown_region`; on a data route, a known code that does not serve the route's product is
     * 403 `product_not_in_region` instead (`standard?region=au`).
     */
    region?: string;
  };

  export class GetSpotlightError extends ApiError {
    declare readonly payload:
      | Declared<"error304", undefined>
      | Declared<"v2Spotlight400ErrorGetSpotlight", V2Spotlight400ErrorGetSpotlight>
      | Declared<"error4042", Error4042>
      | Declared<"error4032", Error4032>
      | Declared<"error500Error", Error500Error>
      | Declared<"error502", undefined>
      | Declared<"error503", Error503>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetSpotlightError> = [
      { on: 304, kind: "error304", decode: { kind: "empty" } },
      {
        on: 400,
        kind: "v2Spotlight400ErrorGetSpotlight",
        decode: { kind: "json", schema: v2Spotlight400ErrorGetSpotlightSchema },
      },
      { on: 404, kind: "error4042", decode: { kind: "json", schema: error4042Schema } },
      { on: 429, kind: "error4032", decode: { kind: "json", schema: error4032Schema } },
      { on: 500, kind: "error500Error", decode: { kind: "json", schema: error500ErrorSchema } },
      { on: 502, kind: "error502", decode: { kind: "empty" } },
      { on: 503, kind: "error503", decode: { kind: "json", schema: error503Schema } },
    ];
  }

  export type GetStatusRequest = {
    /**
     * ONE lowercase region code (`/v2/regions` lists yours). Missing means `uk`: on a data route
     * only when your key covers `uk`, else 400 `region_required` naming a code your key has; on
     * discovery and keyless routes always. A comma list, the parameter sent twice or an uppercase
     * code is 400 `bad_request`; an unknown code, or one with no live bookmaker here, is 404
     * `unknown_region`.
     */
    region?: string;
  };

  export class GetStatusError extends ApiError {
    declare readonly payload:
      | Declared<"error400", Error400>
      | Declared<"error4292", Error4292>
      | Declared<"error429", Error429>
      | Declared<"error500Error", Error500Error>
      | Declared<"error502", undefined>
      | Declared<"error503", Error503>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetStatusError> = [
      { on: 400, kind: "error400", decode: { kind: "json", schema: error400Schema } },
      { on: 404, kind: "error4292", decode: { kind: "json", schema: error4292Schema } },
      { on: 429, kind: "error429", decode: { kind: "json", schema: error429Schema } },
      { on: 500, kind: "error500Error", decode: { kind: "json", schema: error500ErrorSchema } },
      { on: 502, kind: "error502", decode: { kind: "empty" } },
      { on: 503, kind: "error503", decode: { kind: "json", schema: error503Schema } },
    ];
  }
}
