<!-- Generated file — do not edit; regenerated with the SDK. -->

# Odds — operations

Accessor: `client.odds` · Source: `src/resources/odds.ts` · 3 operations · Request and error types: namespace `Odds`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `oddsrelay`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getMatchedBoard

- **Signature**: `getMatchedBoard(request: Odds.GetMatchedBoardRequest, options?: RequestOptions): ApiPromise<V2OddsResponse, Odds.GetMatchedBoardError>`
- **Wire**: `GET /v2/odds/{type}`
- **Auth**: any of `bearerAuth`, `apiKeyHeader` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `V2OddsResponse`
- **Error**: `OddsrelayError` with `kind: "api"`, an instance of `Odds.GetMatchedBoardError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error304"` [304] no body · `"error429"` [400] `Error429` · `"error503"` [401] `Error503` · `"error4292"` [402] `Error4292` · `"error4032"` [403] `Error4032` · `"v2Odds404ErrorGetMatchedBoard"` [404] `V2Odds404ErrorGetMatchedBoard` · `"error401"` [429] `Error401` · `"error400"` [500] `Error400` · `"error403"` [503] `Error403` · `"error502"` [502] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Odds.GetMatchedBoardRequest` (13):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `type` | `path` | — | `Type2GetMatchedBoard` | yes |
| `region` | `query` | — | `string` | no |
| `format` | `query` | — | `FormatVariantXdiqbb` | no |
| `oddsFormat` | `query` | — | `OddsFormatVariantAcddzc` | no |
| `dateFormat` | `query` | — | `DateFormatVariantYtqjes` | no |
| `quote` | `query` | — | `string` | no |
| `sports` | `query` | — | `string` | no |
| `bookmakers` | `query` | — | `string` | no |
| `exchanges` | `query` | — | `string` | no |
| `markets` | `query` | — | `string` | no |
| `commenceTimeFrom` | `query` | — | `string` | no |
| `commenceTimeTo` | `query` | — | `string` | no |
| `acceptEncoding` | `header` | `Accept-Encoding` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `Type2GetMatchedBoard` | `type2GetMatchedBoardSchema` | `src/models/type2-get-matched-board.ts` |
| `FormatVariantXdiqbb` | `formatVariantXdiqbbSchema` | `src/models/format-variant-xdiqbb.ts` |
| `OddsFormatVariantAcddzc` | `oddsFormatVariantAcddzcSchema` | `src/models/odds-format-variant-acddzc.ts` |
| `DateFormatVariantYtqjes` | `dateFormatVariantYtqjesSchema` | `src/models/date-format-variant-ytqjes.ts` |
| `V2OddsResponse` | `v2OddsResponseSchema` | `src/models/unions/v2-odds-response.ts` |
| `Error429` | `error429Schema` | `src/models/error429.ts` |
| `Error503` | `error503Schema` | `src/models/error503.ts` |
| `Error4292` | `error4292Schema` | `src/models/error4292.ts` |
| `Error4032` | `error4032Schema` | `src/models/error4032.ts` |
| `V2Odds404ErrorGetMatchedBoard` | `v2Odds404ErrorGetMatchedBoardSchema` | `src/models/v2-odds404-error-get-matched-board.ts` |
| `Error401` | `error401Schema` | `src/models/error401.ts` |
| `Error400` | `error400Schema` | `src/models/error400.ts` |
| `Error403` | `error403Schema` | `src/models/error403.ts` |

### getRawBoard

- **Signature**: `getRawBoard(request: Odds.GetRawBoardRequest, options?: RequestOptions): ApiPromise<V2OddsRawResponse, Odds.GetRawBoardError>`
- **Wire**: `GET /v2/odds/raw`
- **Auth**: any of `bearerAuth`, `apiKeyHeader` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `V2OddsRawResponse`
- **Error**: `OddsrelayError` with `kind: "api"`, an instance of `Odds.GetRawBoardError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error304"` [304] no body · `"error429"` [400] `Error429` · `"error503"` [401] `Error503` · `"error4292"` [402] `Error4292` · `"error4032"` [403] `Error4032` · `"v2OddsRaw404ErrorGetRawBoard"` [404] `V2OddsRaw404ErrorGetRawBoard` · `"error401"` [429] `Error401` · `"error400"` [500] `Error400` · `"error403"` [503] `Error403` · `"error502"` [502] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Odds.GetRawBoardRequest` (21):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `region` | `query` | — | `string` | no |
| `format` | `query` | — | `FormatVariantXdiqbb` | no |
| `oddsFormat` | `query` | — | `OddsFormatVariantAcddzc` | no |
| `dateFormat` | `query` | — | `DateFormatVariantYtqjes` | no |
| `sports` | `query` | — | `string` | no |
| `sport` | `query` | — | `string` | no |
| `leagues` | `query` | — | `string` | no |
| `bookmakers` | `query` | — | `string` | no |
| `requireBookmakers` | `query` | — | `string` | no |
| `markets` | `query` | — | `string` | no |
| `eventIds` | `query` | — | `string` | no |
| `commenceTimeFrom` | `query` | — | `string` | no |
| `commenceTimeTo` | `query` | — | `string` | no |
| `updatedSince` | `query` | — | `string` | no |
| `exchangesOnly` | `query` | — | `BookmakersOnlyGetRawBoard` | no |
| `includeLinks` | `query` | — | `BookmakersOnlyVariantQidgfg` | no |
| `includeLiquidity` | `query` | — | `BookmakersOnlyVariantVgaztr` | no |
| `cursor` | `query` | — | `string` | no |
| `limit` | `query` | — | `number` | no |
| `quote` | `query` | — | `string` | no |
| `acceptEncoding` | `header` | `Accept-Encoding` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `FormatVariantXdiqbb` | `formatVariantXdiqbbSchema` | `src/models/format-variant-xdiqbb.ts` |
| `OddsFormatVariantAcddzc` | `oddsFormatVariantAcddzcSchema` | `src/models/odds-format-variant-acddzc.ts` |
| `DateFormatVariantYtqjes` | `dateFormatVariantYtqjesSchema` | `src/models/date-format-variant-ytqjes.ts` |
| `BookmakersOnlyGetRawBoard` | `bookmakersOnlyGetRawBoardSchema` | `src/models/bookmakers-only-get-raw-board.ts` |
| `BookmakersOnlyVariantQidgfg` | `bookmakersOnlyVariantQidgfgSchema` | `src/models/bookmakers-only-variant-qidgfg.ts` |
| `BookmakersOnlyVariantVgaztr` | `bookmakersOnlyVariantVgaztrSchema` | `src/models/bookmakers-only-variant-vgaztr.ts` |
| `V2OddsRawResponse` | `v2OddsRawResponseSchema` | `src/models/unions/v2-odds-raw-response.ts` |
| `Error429` | `error429Schema` | `src/models/error429.ts` |
| `Error503` | `error503Schema` | `src/models/error503.ts` |
| `Error4292` | `error4292Schema` | `src/models/error4292.ts` |
| `Error4032` | `error4032Schema` | `src/models/error4032.ts` |
| `V2OddsRaw404ErrorGetRawBoard` | `v2OddsRaw404ErrorGetRawBoardSchema` | `src/models/v2-odds-raw404-error-get-raw-board.ts` |
| `Error401` | `error401Schema` | `src/models/error401.ts` |
| `Error400` | `error400Schema` | `src/models/error400.ts` |
| `Error403` | `error403Schema` | `src/models/error403.ts` |

### getRawEvent

- **Signature**: `getRawEvent(request: Odds.GetRawEventRequest, options?: RequestOptions): ApiPromise<V2OddsEventResponse, Odds.GetRawEventError>`
- **Wire**: `GET /v2/odds/event/{id}`
- **Auth**: any of `bearerAuth`, `apiKeyHeader` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `V2OddsEventResponse`
- **Error**: `OddsrelayError` with `kind: "api"`, an instance of `Odds.GetRawEventError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error304"` [304] no body · `"error429"` [400] `Error429` · `"error503"` [401] `Error503` · `"error4292"` [402] `Error4292` · `"error4032"` [403] `Error4032` · `"v2OddsEvent404ErrorGetRawEvent"` [404] `V2OddsEvent404ErrorGetRawEvent` · `"error401"` [429] `Error401` · `"error400"` [500] `Error400` · `"error403"` [503] `Error403` · `"error502"` [502] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Odds.GetRawEventRequest` (7):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `region` | `query` | `string` | no |
| `oddsFormat` | `query` | `OddsFormatVariantAcddzc` | no |
| `dateFormat` | `query` | `DateFormatVariantYtqjes` | no |
| `includeLinks` | `query` | `BookmakersOnlyVariantQidgfg` | no |
| `includeLiquidity` | `query` | `BookmakersOnlyVariantVgaztr` | no |
| `quote` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `OddsFormatVariantAcddzc` | `oddsFormatVariantAcddzcSchema` | `src/models/odds-format-variant-acddzc.ts` |
| `DateFormatVariantYtqjes` | `dateFormatVariantYtqjesSchema` | `src/models/date-format-variant-ytqjes.ts` |
| `BookmakersOnlyVariantQidgfg` | `bookmakersOnlyVariantQidgfgSchema` | `src/models/bookmakers-only-variant-qidgfg.ts` |
| `BookmakersOnlyVariantVgaztr` | `bookmakersOnlyVariantVgaztrSchema` | `src/models/bookmakers-only-variant-vgaztr.ts` |
| `V2OddsEventResponse` | `v2OddsEventResponseSchema` | `src/models/unions/v2-odds-event-response.ts` |
| `Error429` | `error429Schema` | `src/models/error429.ts` |
| `Error503` | `error503Schema` | `src/models/error503.ts` |
| `Error4292` | `error4292Schema` | `src/models/error4292.ts` |
| `Error4032` | `error4032Schema` | `src/models/error4032.ts` |
| `V2OddsEvent404ErrorGetRawEvent` | `v2OddsEvent404ErrorGetRawEventSchema` | `src/models/v2-odds-event404-error-get-raw-event.ts` |
| `Error401` | `error401Schema` | `src/models/error401.ts` |
| `Error400` | `error400Schema` | `src/models/error400.ts` |
| `Error403` | `error403Schema` | `src/models/error403.ts` |

