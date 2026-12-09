<!-- Generated file — do not edit; regenerated with the SDK. -->

# Service — operations

Accessor: `client.service` · Source: `src/resources/service.ts` · 6 operations · Request and error types: namespace `Service`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `oddsrelay`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getCoverage

- **Signature**: `getCoverage(request?: Service.GetCoverageRequest, options?: RequestOptions): ApiPromise<V2CoverageResponse, Service.GetCoverageError>`
- **Wire**: `GET /v2/coverage`
- **Auth**: any of `bearerAuth`, `apiKeyHeader`, or anonymous — the first one configured is sent, otherwise nothing
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `V2CoverageResponse`
- **Error**: `OddsrelayError` with `kind: "api"`, an instance of `Service.GetCoverageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Error400` · `"error401"` [401] `Error401` · `"error403"` [403] `Error403` · `"error4292"` [404] `Error4292` · `"error429"` [429] `Error429` · `"error500Error"` [500] `Error500Error` · `"error503"` [503] `Error503` · `"error502"` [502] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Service.GetCoverageRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `region` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `V2CoverageResponse` | `v2CoverageResponseSchema` | `src/models/unions/v2-coverage-response.ts` |
| `Error400` | `error400Schema` | `src/models/error400.ts` |
| `Error401` | `error401Schema` | `src/models/error401.ts` |
| `Error403` | `error403Schema` | `src/models/error403.ts` |
| `Error4292` | `error4292Schema` | `src/models/error4292.ts` |
| `Error429` | `error429Schema` | `src/models/error429.ts` |
| `Error500Error` | `error500ErrorSchema` | `src/models/error500-error.ts` |
| `Error503` | `error503Schema` | `src/models/error503.ts` |

### getHealth

- **Signature**: `getHealth(options?: RequestOptions): ApiPromise<Health, Service.GetHealthError>`
- **Wire**: `GET /v2/health`
- **Auth**: any of `bearerAuth`, `apiKeyHeader` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Health`
- **Error**: `OddsrelayError` with `kind: "api"`, an instance of `Service.GetHealthError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Error400` · `"error401"` [401] `Error401` · `"error403"` [403] `Error403` · `"error429"` [429] `Error429` · `"error500Error"` [500] `Error500Error` · `"error503"` [503] `Error503` · `"error502"` [502] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `Health` | `healthSchema` | `src/models/health.ts` |
| `Error400` | `error400Schema` | `src/models/error400.ts` |
| `Error401` | `error401Schema` | `src/models/error401.ts` |
| `Error403` | `error403Schema` | `src/models/error403.ts` |
| `Error429` | `error429Schema` | `src/models/error429.ts` |
| `Error500Error` | `error500ErrorSchema` | `src/models/error500-error.ts` |
| `Error503` | `error503Schema` | `src/models/error503.ts` |

### getLiveness

- **Signature**: `getLiveness(options?: RequestOptions): ApiPromise<string, Service.GetLivenessError>`
- **Wire**: `GET /healthz`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `string` — `text/plain;charset=utf-8`, decoded by the plain-text scalar decoder, not by a model
- **Error**: `OddsrelayError` with `kind: "api"`, an instance of `Service.GetLivenessError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error503"` [503] `string` · `"error502"` [502] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

### getOpenApi

- **Signature**: `getOpenApi(options?: RequestOptions): ApiPromise<Record<string, unknown>, Service.GetOpenApiError>`
- **Wire**: `GET /v2/openapi.json`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `OddsrelayError` with `kind: "api"`, an instance of `Service.GetOpenApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error304"` [304] no body · `"error400"` [400] `Error400` · `"error429"` [429] `Error429` · `"error500Error"` [500] `Error500Error` · `"error502"` [502] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `Error400` | `error400Schema` | `src/models/error400.ts` |
| `Error429` | `error429Schema` | `src/models/error429.ts` |
| `Error500Error` | `error500ErrorSchema` | `src/models/error500-error.ts` |

### getSpotlight

- **Signature**: `getSpotlight(request?: Service.GetSpotlightRequest, options?: RequestOptions): ApiPromise<Spotlight, Service.GetSpotlightError>`
- **Wire**: `GET /v2/spotlight`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Spotlight`
- **Error**: `OddsrelayError` with `kind: "api"`, an instance of `Service.GetSpotlightError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error304"` [304] no body · `"v2Spotlight400ErrorGetSpotlight"` [400] `V2Spotlight400ErrorGetSpotlight` · `"error4042"` [404] `Error4042` · `"error4032"` [429] `Error4032` · `"error500Error"` [500] `Error500Error` · `"error502"` [502] no body · `"error503"` [503] `Error503` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Service.GetSpotlightRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `region` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Spotlight` | `spotlightSchema` | `src/models/spotlight.ts` |
| `V2Spotlight400ErrorGetSpotlight` | `v2Spotlight400ErrorGetSpotlightSchema` | `src/models/v2-spotlight400-error-get-spotlight.ts` |
| `Error4042` | `error4042Schema` | `src/models/error4042.ts` |
| `Error4032` | `error4032Schema` | `src/models/error4032.ts` |
| `Error500Error` | `error500ErrorSchema` | `src/models/error500-error.ts` |
| `Error503` | `error503Schema` | `src/models/error503.ts` |

### getStatus

- **Signature**: `getStatus(request?: Service.GetStatusRequest, options?: RequestOptions): ApiPromise<Status2, Service.GetStatusError>`
- **Wire**: `GET /v2/status`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Status2`
- **Error**: `OddsrelayError` with `kind: "api"`, an instance of `Service.GetStatusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] `Error400` · `"error4292"` [404] `Error4292` · `"error429"` [429] `Error429` · `"error500Error"` [500] `Error500Error` · `"error502"` [502] no body · `"error503"` [503] `Error503` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Service.GetStatusRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `region` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Status2` | `status2Schema` | `src/models/status2.ts` |
| `Error400` | `error400Schema` | `src/models/error400.ts` |
| `Error4292` | `error4292Schema` | `src/models/error4292.ts` |
| `Error429` | `error429Schema` | `src/models/error429.ts` |
| `Error500Error` | `error500ErrorSchema` | `src/models/error500-error.ts` |
| `Error503` | `error503Schema` | `src/models/error503.ts` |

