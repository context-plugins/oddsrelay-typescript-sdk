<!-- Generated file — do not edit; regenerated with the SDK. -->

# HistoricalApi — operations

Accessor: `client.historicalApi` · Source: `src/resources/historical-api.ts` · 5 operations · Request and error types: namespace `HistoricalApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `oddsrelay`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getHistoricalClosing

- **Signature**: `getHistoricalClosing(request: HistoricalApi.GetHistoricalClosingRequest, options?: RequestOptions): ApiPromise<V2HistoricalClosingResponse, HistoricalApi.GetHistoricalClosingError>`
- **Wire**: `GET /v2/historical/closing`
- **Auth**: any of `bearerAuth`, `apiKeyHeader` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `V2HistoricalClosingResponse`
- **Error**: `OddsrelayError` with `kind: "api"`, an instance of `HistoricalApi.GetHistoricalClosingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error304"` [304] no body · `"error429"` [400] `Error429` · `"error503"` [401] `Error503` · `"error4292"` [402] `Error4292` · `"error4032"` [403] `Error4032` · `"v2HistoricalClosing404ErrorGetHistoricalClosing"` [404] `V2HistoricalClosing404ErrorGetHistoricalClosing` · `"error401"` [429] `Error401` · `"error400"` [500] `Error400` · `"error403"` [503] `Error403` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HistoricalApi.GetHistoricalClosingRequest` (11):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `date` | `query` | `string` (date) | yes | — |
| `sports` | `query` | `string` | yes | — |
| `region` | `query` | `RegionVariantVqsiro` | no | — |
| `bookmakers` | `query` | `string` | no | — |
| `exchanges` | `query` | `string` | no | — |
| `markets` | `query` | `string` | no | — |
| `exchangesOnly` | `query` | `ExchangesOnlyVariantOmqhuy` | no | — |
| `bookmakersOnly` | `query` | `BookmakersOnlyVariantByvjxx` | no | — |
| `limit` | `query` | `number` | no | `50` |
| `cursor` | `query` | `string` | no | — |
| `quote` | `query` | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `RegionVariantVqsiro` | `regionVariantVqsiroSchema` | `src/models/region-variant-vqsiro.ts` |
| `ExchangesOnlyVariantOmqhuy` | `exchangesOnlyVariantOmqhuySchema` | `src/models/exchanges-only-variant-omqhuy.ts` |
| `BookmakersOnlyVariantByvjxx` | `bookmakersOnlyVariantByvjxxSchema` | `src/models/bookmakers-only-variant-byvjxx.ts` |
| `V2HistoricalClosingResponse` | `v2HistoricalClosingResponseSchema` | `src/models/unions/v2-historical-closing-response.ts` |
| `Error429` | `error429Schema` | `src/models/error429.ts` |
| `Error503` | `error503Schema` | `src/models/error503.ts` |
| `Error4292` | `error4292Schema` | `src/models/error4292.ts` |
| `Error4032` | `error4032Schema` | `src/models/error4032.ts` |
| `V2HistoricalClosing404ErrorGetHistoricalClosing` | `v2HistoricalClosing404ErrorGetHistoricalClosingSchema` | `src/models/v2-historical-closing404-error-get-historical-closing.ts` |
| `Error401` | `error401Schema` | `src/models/error401.ts` |
| `Error400` | `error400Schema` | `src/models/error400.ts` |
| `Error403` | `error403Schema` | `src/models/error403.ts` |

### getHistoricalEventOdds

- **Signature**: `getHistoricalEventOdds(request: HistoricalApi.GetHistoricalEventOddsRequest, options?: RequestOptions): ApiPromise<V2HistoricalEventsOddsResponse, HistoricalApi.GetHistoricalEventOddsError>`
- **Wire**: `GET /v2/historical/events/{id}/odds`
- **Auth**: any of `bearerAuth`, `apiKeyHeader` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `V2HistoricalEventsOddsResponse`
- **Error**: `OddsrelayError` with `kind: "api"`, an instance of `HistoricalApi.GetHistoricalEventOddsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error304"` [304] no body · `"error429"` [400] `Error429` · `"error503"` [401] `Error503` · `"error4292"` [402] `Error4292` · `"error4032"` [403] `Error4032` · `"v2HistoricalEventsOdds404ErrorGetHistoricalEventOdds"` [404] `V2HistoricalEventsOdds404ErrorGetHistoricalEventOdds` · `"error401"` [429] `Error401` · `"error400"` [500] `Error400` · `"error403"` [503] `Error403` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HistoricalApi.GetHistoricalEventOddsRequest` (13):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `id` | `path` | `string` | yes | — |
| `from` | `query` | `Date` (date-time) | yes | — |
| `to` | `query` | `Date` (date-time) | no | — |
| `region` | `query` | `RegionVariantVqsiro` | no | — |
| `oddsFormat` | `query` | `OddsFormatVariantAcddzc` | no | — |
| `bookmakers` | `query` | `string` | no | — |
| `exchanges` | `query` | `string` | no | — |
| `markets` | `query` | `string` | no | — |
| `exchangesOnly` | `query` | `ExchangesOnlyVariantOmqhuy` | no | — |
| `bookmakersOnly` | `query` | `BookmakersOnlyVariantByvjxx` | no | — |
| `limit` | `query` | `number` | no | `5000` |
| `cursor` | `query` | `string` | no | — |
| `quote` | `query` | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `RegionVariantVqsiro` | `regionVariantVqsiroSchema` | `src/models/region-variant-vqsiro.ts` |
| `OddsFormatVariantAcddzc` | `oddsFormatVariantAcddzcSchema` | `src/models/odds-format-variant-acddzc.ts` |
| `ExchangesOnlyVariantOmqhuy` | `exchangesOnlyVariantOmqhuySchema` | `src/models/exchanges-only-variant-omqhuy.ts` |
| `BookmakersOnlyVariantByvjxx` | `bookmakersOnlyVariantByvjxxSchema` | `src/models/bookmakers-only-variant-byvjxx.ts` |
| `V2HistoricalEventsOddsResponse` | `v2HistoricalEventsOddsResponseSchema` | `src/models/unions/v2-historical-events-odds-response.ts` |
| `Error429` | `error429Schema` | `src/models/error429.ts` |
| `Error503` | `error503Schema` | `src/models/error503.ts` |
| `Error4292` | `error4292Schema` | `src/models/error4292.ts` |
| `Error4032` | `error4032Schema` | `src/models/error4032.ts` |
| `V2HistoricalEventsOdds404ErrorGetHistoricalEventOdds` | `v2HistoricalEventsOdds404ErrorGetHistoricalEventOddsSchema` | `src/models/v2-historical-events-odds404-error-get-historical-event-odds.ts` |
| `Error401` | `error401Schema` | `src/models/error401.ts` |
| `Error400` | `error400Schema` | `src/models/error400.ts` |
| `Error403` | `error403Schema` | `src/models/error403.ts` |

### getHistoricalFile

- **Signature**: `getHistoricalFile(request: HistoricalApi.GetHistoricalFileRequest, options?: RequestOptions): ApiPromise<BinaryContent, HistoricalApi.GetHistoricalFileError>`
- **Wire**: `GET /v2/historical/files/{tier}/{sport}/{file}`
- **Auth**: any of `bearerAuth`, `apiKeyHeader` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `BinaryContent` — an unread `stream` the caller owns: buffer it with `new Response(…)`, read it with a reader or `for await`, or release it with `stream.cancel()`
- **Error**: `OddsrelayError` with `kind: "api"`, an instance of `HistoricalApi.GetHistoricalFileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error304"` [304] no body · `"error429"` [400] `Error429` · `"error503"` [401] `Error503` · `"error4292"` [402] `Error4292` · `"error4032"` [403] `Error4032` · `"v2HistoricalFilesFile404ErrorGetHistoricalFile"` [404] `V2HistoricalFilesFile404ErrorGetHistoricalFile` · `"error401"` [429] `Error401` · `"error400"` [500] `Error400` · `"error403"` [503] `Error403` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HistoricalApi.GetHistoricalFileRequest` (5):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `tier` | `path` | `TierGetHistoricalFile` | yes |
| `sport` | `path` | `string` | yes |
| `file` | `path` | `string` | yes |
| `region` | `query` | `RegionVariantVqsiro` | no |
| `quote` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TierGetHistoricalFile` | `tierGetHistoricalFileSchema` | `src/models/tier-get-historical-file.ts` |
| `RegionVariantVqsiro` | `regionVariantVqsiroSchema` | `src/models/region-variant-vqsiro.ts` |
| `Error429` | `error429Schema` | `src/models/error429.ts` |
| `Error503` | `error503Schema` | `src/models/error503.ts` |
| `Error4292` | `error4292Schema` | `src/models/error4292.ts` |
| `Error4032` | `error4032Schema` | `src/models/error4032.ts` |
| `V2HistoricalFilesFile404ErrorGetHistoricalFile` | `v2HistoricalFilesFile404ErrorGetHistoricalFileSchema` | `src/models/v2-historical-files-file404-error-get-historical-file.ts` |
| `Error401` | `error401Schema` | `src/models/error401.ts` |
| `Error400` | `error400Schema` | `src/models/error400.ts` |
| `Error403` | `error403Schema` | `src/models/error403.ts` |

### getHistoricalRaw

- **Signature**: `getHistoricalRaw(request: HistoricalApi.GetHistoricalRawRequest, options?: RequestOptions): ApiPromise<V2HistoricalOddsRawResponse, HistoricalApi.GetHistoricalRawError>`
- **Wire**: `GET /v2/historical/odds/raw`
- **Auth**: any of `bearerAuth`, `apiKeyHeader` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `V2HistoricalOddsRawResponse`
- **Error**: `OddsrelayError` with `kind: "api"`, an instance of `HistoricalApi.GetHistoricalRawError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error304"` [304] no body · `"error429"` [400] `Error429` · `"error503"` [401] `Error503` · `"error4292"` [402] `Error4292` · `"error4032"` [403] `Error4032` · `"v2HistoricalOddsRaw404ErrorGetHistoricalRaw"` [404] `V2HistoricalOddsRaw404ErrorGetHistoricalRaw` · `"error401"` [429] `Error401` · `"error400"` [500] `Error400` · `"error403"` [503] `Error403` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HistoricalApi.GetHistoricalRawRequest` (17):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `date` | `query` | — | `Date` (date-time) | yes | — |
| `sports` | `query` | — | `string` | yes | — |
| `region` | `query` | — | `RegionVariantVqsiro` | no | — |
| `format` | `query` | — | `FormatVariantXdiqbb` | no | — |
| `oddsFormat` | `query` | — | `OddsFormatVariantAcddzc` | no | — |
| `dateFormat` | `query` | — | `DateFormatGetHistoricalRaw` | no | — |
| `bookmakers` | `query` | — | `string` | no | — |
| `exchanges` | `query` | — | `string` | no | — |
| `markets` | `query` | — | `string` | no | — |
| `eventIds` | `query` | — | `string` | no | — |
| `exchangesOnly` | `query` | — | `ExchangesOnlyVariantOmqhuy` | no | — |
| `bookmakersOnly` | `query` | — | `BookmakersOnlyVariantByvjxx` | no | — |
| `includeLiquidity` | `query` | — | `IncludeLiquidityGetHistoricalRaw` | no | — |
| `limit` | `query` | — | `number` | no | `250` |
| `cursor` | `query` | — | `string` | no | — |
| `quote` | `query` | — | `string` | no | — |
| `acceptEncoding` | `header` | `Accept-Encoding` | `string` | yes | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `RegionVariantVqsiro` | `regionVariantVqsiroSchema` | `src/models/region-variant-vqsiro.ts` |
| `FormatVariantXdiqbb` | `formatVariantXdiqbbSchema` | `src/models/format-variant-xdiqbb.ts` |
| `OddsFormatVariantAcddzc` | `oddsFormatVariantAcddzcSchema` | `src/models/odds-format-variant-acddzc.ts` |
| `DateFormatGetHistoricalRaw` | `dateFormatGetHistoricalRawSchema` | `src/models/date-format-get-historical-raw.ts` |
| `ExchangesOnlyVariantOmqhuy` | `exchangesOnlyVariantOmqhuySchema` | `src/models/exchanges-only-variant-omqhuy.ts` |
| `BookmakersOnlyVariantByvjxx` | `bookmakersOnlyVariantByvjxxSchema` | `src/models/bookmakers-only-variant-byvjxx.ts` |
| `IncludeLiquidityGetHistoricalRaw` | `includeLiquidityGetHistoricalRawSchema` | `src/models/include-liquidity-get-historical-raw.ts` |
| `V2HistoricalOddsRawResponse` | `v2HistoricalOddsRawResponseSchema` | `src/models/unions/v2-historical-odds-raw-response.ts` |
| `Error429` | `error429Schema` | `src/models/error429.ts` |
| `Error503` | `error503Schema` | `src/models/error503.ts` |
| `Error4292` | `error4292Schema` | `src/models/error4292.ts` |
| `Error4032` | `error4032Schema` | `src/models/error4032.ts` |
| `V2HistoricalOddsRaw404ErrorGetHistoricalRaw` | `v2HistoricalOddsRaw404ErrorGetHistoricalRawSchema` | `src/models/v2-historical-odds-raw404-error-get-historical-raw.ts` |
| `Error401` | `error401Schema` | `src/models/error401.ts` |
| `Error400` | `error400Schema` | `src/models/error400.ts` |
| `Error403` | `error403Schema` | `src/models/error403.ts` |

### listHistoricalFiles

- **Signature**: `listHistoricalFiles(request?: HistoricalApi.ListHistoricalFilesRequest, options?: RequestOptions): ApiPromise<FilesEnvelope, HistoricalApi.ListHistoricalFilesError>`
- **Wire**: `GET /v2/historical/files`
- **Auth**: any of `bearerAuth`, `apiKeyHeader` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `FilesEnvelope`
- **Error**: `OddsrelayError` with `kind: "api"`, an instance of `HistoricalApi.ListHistoricalFilesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error304"` [304] no body · `"error429"` [400] `Error429` · `"error503"` [401] `Error503` · `"error4032"` [403] `Error4032` · `"v2HistoricalFiles404ErrorListHistoricalFiles"` [404] `V2HistoricalFiles404ErrorListHistoricalFiles` · `"error401"` [429] `Error401` · `"error400"` [500] `Error400` · `"error403"` [503] `Error403` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HistoricalApi.ListHistoricalFilesRequest` (5):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `tier` | `query` | `TierListHistoricalFiles` | no |
| `sports` | `query` | `string` | no |
| `from` | `query` | `Date` (date-time) | no |
| `to` | `query` | `Date` (date-time) | no |
| `region` | `query` | `RegionVariantVqsiro` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TierListHistoricalFiles` | `tierListHistoricalFilesSchema` | `src/models/tier-list-historical-files.ts` |
| `RegionVariantVqsiro` | `regionVariantVqsiroSchema` | `src/models/region-variant-vqsiro.ts` |
| `FilesEnvelope` | `filesEnvelopeSchema` | `src/models/files-envelope.ts` |
| `Error429` | `error429Schema` | `src/models/error429.ts` |
| `Error503` | `error503Schema` | `src/models/error503.ts` |
| `Error4032` | `error4032Schema` | `src/models/error4032.ts` |
| `V2HistoricalFiles404ErrorListHistoricalFiles` | `v2HistoricalFiles404ErrorListHistoricalFilesSchema` | `src/models/v2-historical-files404-error-list-historical-files.ts` |
| `Error401` | `error401Schema` | `src/models/error401.ts` |
| `Error400` | `error400Schema` | `src/models/error400.ts` |
| `Error403` | `error403Schema` | `src/models/error403.ts` |

