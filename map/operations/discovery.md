<!-- Generated file — do not edit; regenerated with the SDK. -->

# Discovery — operations

Accessor: `client.discovery` · Source: `src/resources/discovery.ts` · 6 operations · Request and error types: namespace `Discovery`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `oddsrelay`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### eventChanges

- **Signature**: `eventChanges(request: Discovery.EventChangesRequest, options?: RequestOptions): ApiPromise<V2EventsChangesResponse, Discovery.EventChangesError>`
- **Wire**: `GET /v2/events/changes`
- **Auth**: any of `bearerAuth`, `apiKeyHeader` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `V2EventsChangesResponse`
- **Error**: `OddsrelayError` with `kind: "api"`, an instance of `Discovery.EventChangesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error304"` [304] no body · `"error4032"` [400] `Error4032` · `"error503"` [401] `Error503` · `"error40322"` [403] `Error4032` · `"error4002"` [404] `Error4002` · `"error410"` [410] `Error410` · `"error4292"` [429] `Error4292` · `"error400"` [500] `Error400` · `"error403"` [503] `Error403` · `"error502"` [502] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Discovery.EventChangesRequest` (9):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `since` | `query` | `string` | yes | — |
| `region` | `query` | `string` | no | — |
| `sports` | `query` | `string` | no | — |
| `leagues` | `query` | `string` | no | — |
| `eventIds` | `query` | `string` | no | — |
| `commenceTimeFrom` | `query` | `string` | no | — |
| `commenceTimeTo` | `query` | `string` | no | — |
| `limit` | `query` | `number` | no | `1000` |
| `dateFormat` | `query` | `DateFormatVariantKwnvlu` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `DateFormatVariantKwnvlu` | `dateFormatVariantKwnvluSchema` | `src/models/date-format-variant-kwnvlu.ts` |
| `V2EventsChangesResponse` | `v2EventsChangesResponseSchema` | `src/models/v2-events-changes-response.ts` |
| `Error4032` | `error4032Schema` | `src/models/error4032.ts` |
| `Error503` | `error503Schema` | `src/models/error503.ts` |
| `Error4002` | `error4002Schema` | `src/models/error4002.ts` |
| `Error410` | `error410Schema` | `src/models/error410.ts` |
| `Error4292` | `error4292Schema` | `src/models/error4292.ts` |
| `Error400` | `error400Schema` | `src/models/error400.ts` |
| `Error403` | `error403Schema` | `src/models/error403.ts` |

### eventStates

- **Signature**: `eventStates(request?: Discovery.EventStatesRequest, options?: RequestOptions): ApiPromise<V2EventsStateResponse, Discovery.EventStatesError>`
- **Wire**: `GET /v2/events/state`
- **Auth**: any of `bearerAuth`, `apiKeyHeader` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `V2EventsStateResponse`
- **Error**: `OddsrelayError` with `kind: "api"`, an instance of `Discovery.EventStatesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error304"` [304] no body · `"error4032"` [400] `Error4032` · `"error503"` [401] `Error503` · `"error40322"` [403] `Error4032` · `"error4002"` [404] `Error4002` · `"error4292"` [429] `Error4292` · `"error400"` [500] `Error400` · `"error403"` [503] `Error403` · `"error502"` [502] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Discovery.EventStatesRequest` (10):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `region` | `query` | `string` | no | — |
| `sports` | `query` | `string` | no | — |
| `leagues` | `query` | `string` | no | — |
| `eventIds` | `query` | `string` | no | — |
| `states` | `query` | `string` | no | — |
| `commenceTimeFrom` | `query` | `string` | no | — |
| `commenceTimeTo` | `query` | `string` | no | — |
| `limit` | `query` | `number` | no | `1000` |
| `cursor` | `query` | `string` | no | — |
| `dateFormat` | `query` | `DateFormatVariantKwnvlu` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `DateFormatVariantKwnvlu` | `dateFormatVariantKwnvluSchema` | `src/models/date-format-variant-kwnvlu.ts` |
| `V2EventsStateResponse` | `v2EventsStateResponseSchema` | `src/models/v2-events-state-response.ts` |
| `Error4032` | `error4032Schema` | `src/models/error4032.ts` |
| `Error503` | `error503Schema` | `src/models/error503.ts` |
| `Error4002` | `error4002Schema` | `src/models/error4002.ts` |
| `Error4292` | `error4292Schema` | `src/models/error4292.ts` |
| `Error400` | `error400Schema` | `src/models/error400.ts` |
| `Error403` | `error403Schema` | `src/models/error403.ts` |

### listBookmakers

- **Signature**: `listBookmakers(request?: Discovery.ListBookmakersRequest, options?: RequestOptions): ApiPromise<V2BookmakersResponseListBookmakers, Discovery.ListBookmakersError>`
- **Wire**: `GET /v2/bookmakers`
- **Auth**: any of `bearerAuth`, `apiKeyHeader` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `V2BookmakersResponseListBookmakers`
- **Error**: `OddsrelayError` with `kind: "api"`, an instance of `Discovery.ListBookmakersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error304"` [304] no body · `"error429"` [400] `Error429` · `"error503"` [401] `Error503` · `"error4292"` [403] `Error4292` · `"error401"` [429] `Error401` · `"error400"` [500] `Error400` · `"error403"` [503] `Error403` · `"error502"` [502] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Discovery.ListBookmakersRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `format` | `query` | `FormatVariantXdiqbb` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `FormatVariantXdiqbb` | `formatVariantXdiqbbSchema` | `src/models/format-variant-xdiqbb.ts` |
| `V2BookmakersResponseListBookmakers` | `v2BookmakersResponseListBookmakersSchema` | `src/models/unions/v2-bookmakers-response-list-bookmakers.ts` |
| `Error429` | `error429Schema` | `src/models/error429.ts` |
| `Error503` | `error503Schema` | `src/models/error503.ts` |
| `Error4292` | `error4292Schema` | `src/models/error4292.ts` |
| `Error401` | `error401Schema` | `src/models/error401.ts` |
| `Error400` | `error400Schema` | `src/models/error400.ts` |
| `Error403` | `error403Schema` | `src/models/error403.ts` |

### listEvents

- **Signature**: `listEvents(request: Discovery.ListEventsRequest, options?: RequestOptions): ApiPromise<V2EventsResponseListEvents, Discovery.ListEventsError>`
- **Wire**: `GET /v2/events`
- **Auth**: any of `bearerAuth`, `apiKeyHeader` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `V2EventsResponseListEvents`
- **Error**: `OddsrelayError` with `kind: "api"`, an instance of `Discovery.ListEventsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error304"` [304] no body · `"error429"` [400] `Error429` · `"error503"` [401] `Error503` · `"error4292"` [403] `Error4292` · `"v2Events404ErrorListEvents"` [404] `V2Events404ErrorListEvents` · `"error401"` [429] `Error401` · `"error400"` [500] `Error400` · `"error403"` [503] `Error403` · `"error502"` [502] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Discovery.ListEventsRequest` (8):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `sport` | `query` | `string` | yes |
| `region` | `query` | `string` | no |
| `format` | `query` | `FormatVariantXdiqbb` | no |
| `dateFormat` | `query` | `DateFormatVariantYtqjes` | no |
| `cursor` | `query` | `string` | no |
| `eventIds` | `query` | `string` | no |
| `commenceTimeFrom` | `query` | `string` | no |
| `commenceTimeTo` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `FormatVariantXdiqbb` | `formatVariantXdiqbbSchema` | `src/models/format-variant-xdiqbb.ts` |
| `DateFormatVariantYtqjes` | `dateFormatVariantYtqjesSchema` | `src/models/date-format-variant-ytqjes.ts` |
| `V2EventsResponseListEvents` | `v2EventsResponseListEventsSchema` | `src/models/unions/v2-events-response-list-events.ts` |
| `Error429` | `error429Schema` | `src/models/error429.ts` |
| `Error503` | `error503Schema` | `src/models/error503.ts` |
| `Error4292` | `error4292Schema` | `src/models/error4292.ts` |
| `V2Events404ErrorListEvents` | `v2Events404ErrorListEventsSchema` | `src/models/v2-events404-error-list-events.ts` |
| `Error401` | `error401Schema` | `src/models/error401.ts` |
| `Error400` | `error400Schema` | `src/models/error400.ts` |
| `Error403` | `error403Schema` | `src/models/error403.ts` |

### listRegions

- **Signature**: `listRegions(options?: RequestOptions): ApiPromise<Regions, Discovery.ListRegionsError>`
- **Wire**: `GET /v2/regions`
- **Auth**: any of `bearerAuth`, `apiKeyHeader` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Regions`
- **Error**: `OddsrelayError` with `kind: "api"`, an instance of `Discovery.ListRegionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error429"` [400] `Error429` · `"error503"` [401] `Error503` · `"error4292"` [403] `Error4292` · `"error401"` [429] `Error401` · `"error400"` [500] `Error400` · `"error403"` [503] `Error403` · `"error502"` [502] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `Regions` | `regionsSchema` | `src/models/regions.ts` |
| `Error429` | `error429Schema` | `src/models/error429.ts` |
| `Error503` | `error503Schema` | `src/models/error503.ts` |
| `Error4292` | `error4292Schema` | `src/models/error4292.ts` |
| `Error401` | `error401Schema` | `src/models/error401.ts` |
| `Error400` | `error400Schema` | `src/models/error400.ts` |
| `Error403` | `error403Schema` | `src/models/error403.ts` |

### listSports

- **Signature**: `listSports(request?: Discovery.ListSportsRequest, options?: RequestOptions): ApiPromise<V2SportsResponseListSports, Discovery.ListSportsError>`
- **Wire**: `GET /v2/sports`
- **Auth**: any of `bearerAuth`, `apiKeyHeader` — the first one configured is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `V2SportsResponseListSports`
- **Error**: `OddsrelayError` with `kind: "api"`, an instance of `Discovery.ListSportsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error304"` [304] no body · `"error429"` [400] `Error429` · `"error503"` [401] `Error503` · `"error4292"` [403] `Error4292` · `"v2Sports404ErrorListSports"` [404] `V2Sports404ErrorListSports` · `"error401"` [429] `Error401` · `"error400"` [500] `Error400` · `"error403"` [503] `Error403` · `"error502"` [502] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Discovery.ListSportsRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `region` | `query` | `string` | no |
| `format` | `query` | `FormatVariantXdiqbb` | no |
| `dateFormat` | `query` | `DateFormatVariantYtqjes` | no |
| `cursor` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `FormatVariantXdiqbb` | `formatVariantXdiqbbSchema` | `src/models/format-variant-xdiqbb.ts` |
| `DateFormatVariantYtqjes` | `dateFormatVariantYtqjesSchema` | `src/models/date-format-variant-ytqjes.ts` |
| `V2SportsResponseListSports` | `v2SportsResponseListSportsSchema` | `src/models/unions/v2-sports-response-list-sports.ts` |
| `Error429` | `error429Schema` | `src/models/error429.ts` |
| `Error503` | `error503Schema` | `src/models/error503.ts` |
| `Error4292` | `error4292Schema` | `src/models/error4292.ts` |
| `V2Sports404ErrorListSports` | `v2Sports404ErrorListSportsSchema` | `src/models/v2-sports404-error-list-sports.ts` |
| `Error401` | `error401Schema` | `src/models/error401.ts` |
| `Error400` | `error400Schema` | `src/models/error400.ts` |
| `Error403` | `error403Schema` | `src/models/error403.ts` |

