# Reference

> Source: [OddsrelayClient](src/client.ts)

## AccountApi

> Source: [AccountApi](src/resources/account-api.ts)

<details>
<summary><code>getPricing(options?: RequestOptions): ApiPromise&lt;V2PricingResponse, AccountApi.GetPricingError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

The price table every call is priced from, byte for byte. Free. `ETag` is its SHA-256 (`-gz` on the gzip copy); 304 on a match. Gzip unless refused.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.accountApi.getPricing();
  // TODO: Handle 'response' of type V2PricingResponse
} catch (err) {
  // TODO: Handle 'err' of type AccountApi.GetPricingError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accountApi.getPricing().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type V2PricingResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accountApi.getPricing()`

- **OnSuccess**: <code>[V2PricingResponse](src/models/v2-pricing-response.ts)</code>
- **OnError**: throws <code>[AccountApi.GetPricingError](src/resources/account-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.accountApi.getPricing().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;V2PricingResponse, AccountApi.GetPricingError&gt;</code>, with `result.value` of type <code>[V2PricingResponse](src/models/v2-pricing-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[OddsrelayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getUsage(options?: RequestOptions): ApiPromise&lt;Usage, AccountApi.GetUsageError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Free, flood-capped, and answered for a SUSPENDED account too (it shows the reason). Plain JSON. `scope` and `scope_version` are your account's scope (both null when it has none); `key.products` is your key's products within it.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.accountApi.getUsage();
  // TODO: Handle 'response' of type Usage
} catch (err) {
  // TODO: Handle 'err' of type AccountApi.GetUsageError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accountApi.getUsage().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Usage
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accountApi.getUsage()`

- **OnSuccess**: <code>[Usage](src/models/usage.ts)</code>
- **OnError**: throws <code>[AccountApi.GetUsageError](src/resources/account-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.accountApi.getUsage().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Usage, AccountApi.GetUsageError&gt;</code>, with `result.value` of type <code>[Usage](src/models/usage.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[OddsrelayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Discovery

> Source: [Discovery](src/resources/discovery.ts)

<details>
<summary><code>eventChanges(request: Discovery.EventChangesRequest, options?: RequestOptions): ApiPromise&lt;V2EventsChangesResponse, Discovery.EventChangesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

The event-state register's ordered log for one region's lane, from `since` (a snapshot's FIRST `meta.since`, then each reply's `meta.next_since`). Free, like `/v2/events`. Each change carries the FULL row after it (`event`): replace your row with it whenever its `seq` is above yours, whatever `change` says, including values you do not know. A call scans at most 50,000 positions of the log: while `meta.more` is true call again at once with `meta.next_since` (a reply can be empty and still have `more`), then store `meta.next_since` and call again in about 30 s. Filters run on each change as it was written: send exactly your snapshot's filters. A `descriptors` change passes `sports` and `leagues` when the event passes before or after it (an event that leaves your filters still reaches you with its new row); a `kickoff` passes a kick-off window when its old or new kick-off is inside; a `merged` change passes when the merged id does. A kick-off window selects on each change's kick-off at the time of the change: use a fixed window (re-snapshot to move it) or none. On 410 `since_expired`, snapshot again, then look up with `/v2/events/state?eventIds=` every id you hold that the new snapshot lacks, before you hide it. Your account's scope is a ceiling, judged before or after each change like `sports`.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.discovery.eventChanges({
    since: "3fa9c1d2.1840221",
    region: "uk",
    sports: "tennis",
    commenceTimeFrom: "2026-09-17T12:00:00Z",
    commenceTimeTo: "2026-09-17T23:59:59Z",
  });
  // TODO: Handle 'response' of type V2EventsChangesResponse
} catch (err) {
  // TODO: Handle 'err' of type Discovery.EventChangesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.discovery
  .eventChanges({
    since: "3fa9c1d2.1840221",
    region: "uk",
    sports: "tennis",
    commenceTimeFrom: "2026-09-17T12:00:00Z",
    commenceTimeTo: "2026-09-17T23:59:59Z",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type V2EventsChangesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>since</code> | <code>string</code> | Required: the position to follow from, `meta.since` of a snapshot's FIRST page or the previous call's `meta.next_since`. Missing is 400 `missing_param`; not of the form `<epoch>.<seq>` 400 `bad_request`; one this lane can no longer serve 410 `since_expired` with `oldest_since`. |
| <code>region?</code> | <code>string</code> | ONE lowercase region code; missing means `uk`. Event ids are shared across regions wherever the two listings can be matched: a fixture `uk` lists carries its `uk` id on any other region, and an id merged across regions keeps answering in `previous_ids` on its own region's routes. Not matched across regions yet, so served under their own region's id: horse and greyhound racing, outright markets, virtual games, and a fixture two regions list too differently to join. `since` tokens still belong to one lane: `uk`, or every other region. A comma list, the parameter sent twice or an uppercase code is 400 `bad_request`; an unknown code, one another service answers, or one whose lane is not switched on here is 404 `unknown_region`. |
| <code>sports?</code> | <code>string</code> | Comma-separated, at most 20, lowercased, judged exactly as raw's `sports`: a row passes when its `sport_key` starts with a value, its sport name (`football`) equals one, its competition is the one a competition key names, or a key one of its venues files it under starts with a value. Unknown is 400 `unknown_sport` with `valid`. Inside your account's scope (the sports of the products your key holds); outside, 403 `sport_not_in_plan`. |
| <code>leagues?</code> | <code>string</code> | Comma-separated, at most 40: competition names (an event's league or `sport_title`), lowercased. Not checked against a catalogue. |
| <code>eventIds?</code> | <code>string</code> | Comma-separated, at most 50 event ids: only their changes. Add a survivor when one of yours is merged. |
| <code>commenceTimeFrom?</code> | <code>string</code> | Events kicking off at or after this ISO-8601 instant (no offset = UTC; a fraction of a second rounds up). Not ISO-8601 is 400; on the matched boards a From after To is 400. |
| <code>commenceTimeTo?</code> | <code>string</code> | Events kicking off at or before this ISO-8601 instant (no offset = UTC). |
| <code>limit?</code> | <code>number</code> | Changes per call, 1-5000 (default 1000). Anything else is 400.<br>**Default**: 1000 |
| <code>dateFormat?</code> | <code>[DateFormatVariantKwnvlu](src/models/date-format-variant-kwnvlu.ts)</code> | `iso` (default, second-precision ISO-8601 UTC) or `unix` (epoch seconds) for `commence_time`, `from_commence_time`, `state_since`, `first_seen`, `at` and `meta.as_of`. `board_version`, `X-OddsRelay-Version` and `meta.processed_at` never change. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.discovery.eventChanges(request)`

- **OnSuccess**: <code>[V2EventsChangesResponse](src/models/v2-events-changes-response.ts)</code>
- **OnError**: throws <code>[Discovery.EventChangesError](src/resources/discovery.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.discovery.eventChanges(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;V2EventsChangesResponse, Discovery.EventChangesError&gt;</code>, with `result.value` of type <code>[V2EventsChangesResponse](src/models/v2-events-changes-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[OddsrelayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>eventStates(request?: Discovery.EventStatesRequest, options?: RequestOptions): ApiPromise&lt;V2EventsStateResponse, Discovery.EventStatesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

The event-state register's snapshot: each event's FATE in one region's lane, judged across every venue we read, not only your bookmakers — `scheduled` (not known to be over or withdrawn), `started` (pre-match is over), `gone` (withdrawn, confirmed; not issued yet: the changelog dates its start) or `merged` (a duplicate of `merged_into`). Free, like `/v2/events`; it counts against your flood and in-flight caps. Rows are ordered by id and paged with `cursor` (300 s); each page is read in one transaction with the log position in `meta.since`: keep the FIRST page's and follow `/v2/events/changes` from it with the same `region` and filters. List your events from raw (`/v2/odds/raw`), and use these routes for each event's fate: keep an event listed while its state is `scheduled`, even when raw has no prices for it right now; hide it, but keep its row, while it is `started`, `gone` or `merged`. The register covers the ids raw serves in the lane; an id served only on the matched boards answers in `meta.unknown_ids`. Your account's scope is a ceiling: rows outside its sports are never returned. The client recipe and the windows table (K, G and C per sport) are in the docs.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.discovery.eventStates({
    region: "uk",
    sports: "tennis",
    states: "scheduled",
    commenceTimeFrom: "2026-09-17T12:00:00Z",
    commenceTimeTo: "2026-09-17T23:59:59Z",
  });
  // TODO: Handle 'response' of type V2EventsStateResponse
} catch (err) {
  // TODO: Handle 'err' of type Discovery.EventStatesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.discovery
  .eventStates({
    region: "uk",
    sports: "tennis",
    states: "scheduled",
    commenceTimeFrom: "2026-09-17T12:00:00Z",
    commenceTimeTo: "2026-09-17T23:59:59Z",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type V2EventsStateResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>region?</code> | <code>string</code> | ONE lowercase region code; missing means `uk`. Event ids are shared across regions wherever the two listings can be matched: a fixture `uk` lists carries its `uk` id on any other region, and an id merged across regions keeps answering in `previous_ids` on its own region's routes. Not matched across regions yet, so served under their own region's id: horse and greyhound racing, outright markets, virtual games, and a fixture two regions list too differently to join. `since` tokens still belong to one lane: `uk`, or every other region. A comma list, the parameter sent twice or an uppercase code is 400 `bad_request`; an unknown code, one another service answers, or one whose lane is not switched on here is 404 `unknown_region`. |
| <code>sports?</code> | <code>string</code> | Comma-separated, at most 20, lowercased, judged exactly as raw's `sports`: a row passes when its `sport_key` starts with a value, its sport name (`football`) equals one, its competition is the one a competition key names, or a key one of its venues files it under starts with a value. Unknown is 400 `unknown_sport` with `valid`. Inside your account's scope (the sports of the products your key holds); outside, 403 `sport_not_in_plan`. |
| <code>leagues?</code> | <code>string</code> | Comma-separated, at most 40: competition names (an event's league or `sport_title`), lowercased. Not checked against a catalogue. |
| <code>eventIds?</code> | <code>string</code> | Comma-separated, at most 50 event ids: one page holding each id's own row, plus each merged id's final survivor, deduplicated and ordered by id. `sports`, `leagues` and the kick-off window are not applied, and a survivor is returned whatever its sport, window or state; your account's scope still applies. An id with no row here, or outside your scope, is listed in `meta.unknown_ids`. `cursor` cannot be sent with it. |
| <code>states?</code> | <code>string</code> | Comma-separated: `scheduled`, `started`, `gone`, `merged`. Default `scheduled`; all four with `eventIds`. Without `eventIds`, any value but `scheduled` needs `commenceTimeFrom` and `commenceTimeTo` at most 7 days apart. Any other value is 400 `bad_request`. |
| <code>commenceTimeFrom?</code> | <code>string</code> | Events kicking off at or after this ISO-8601 instant (no offset = UTC; a fraction of a second rounds up). Not ISO-8601 is 400; on the matched boards a From after To is 400. |
| <code>commenceTimeTo?</code> | <code>string</code> | Events kicking off at or before this ISO-8601 instant (no offset = UTC). |
| <code>limit?</code> | <code>number</code> | Rows per page, 1-1000 (default 1000). Anything else is 400.<br>**Default**: 1000 |
| <code>cursor?</code> | <code>string</code> | The previous page's `meta.next_cursor`. This route sends no `X-Next-Cursor` header: page with the envelope. A cursor is bound to no account and expires 300 s after it was issued: 400 `cursor expired: start again from the first page`; any other shape 400 `cursor not recognised: start again from the first page`. With `eventIds` (always one page) it is 400. |
| <code>dateFormat?</code> | <code>[DateFormatVariantKwnvlu](src/models/date-format-variant-kwnvlu.ts)</code> | `iso` (default, second-precision ISO-8601 UTC) or `unix` (epoch seconds) for `commence_time`, `from_commence_time`, `state_since`, `first_seen`, `at` and `meta.as_of`. `board_version`, `X-OddsRelay-Version` and `meta.processed_at` never change. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.discovery.eventStates(request)`

- **OnSuccess**: <code>[V2EventsStateResponse](src/models/v2-events-state-response.ts)</code>
- **OnError**: throws <code>[Discovery.EventStatesError](src/resources/discovery.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.discovery.eventStates(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;V2EventsStateResponse, Discovery.EventStatesError&gt;</code>, with `result.value` of type <code>[V2EventsStateResponse](src/models/v2-events-state-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[OddsrelayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listBookmakers(request?: Discovery.ListBookmakersRequest, options?: RequestOptions): ApiPromise&lt;V2BookmakersResponseListBookmakers, Discovery.ListBookmakersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Every bookmaker and exchange key the API serves, with its display name, regions and kind. Free. Takes no `region`: a `region` parameter is 400.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.discovery.listBookmakers();
  // TODO: Handle 'response' of type V2BookmakersResponseListBookmakers
} catch (err) {
  // TODO: Handle 'err' of type Discovery.ListBookmakersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.discovery.listBookmakers().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type V2BookmakersResponseListBookmakers
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>format?</code> | <code>[FormatVariantXdiqbb](src/models/format-variant-xdiqbb.ts)</code> | `envelope` (default): `{meta, data}`. `bare`: the `data` array alone, `meta` moved to `X-*` headers. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.discovery.listBookmakers(request)`

- **OnSuccess**: <code>[V2BookmakersResponseListBookmakers](src/models/unions/v2-bookmakers-response-list-bookmakers.ts)</code>
- **OnError**: throws <code>[Discovery.ListBookmakersError](src/resources/discovery.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.discovery.listBookmakers(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;V2BookmakersResponseListBookmakers, Discovery.ListBookmakersError&gt;</code>, with `result.value` of type <code>[V2BookmakersResponseListBookmakers](src/models/unions/v2-bookmakers-response-list-bookmakers.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[OddsrelayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listEvents(request: Discovery.ListEventsRequest, options?: RequestOptions): ApiPromise&lt;V2EventsResponseListEvents, Discovery.ListEventsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

The events on the matched boards under one sport key or prefix, with the boards carrying each. Free. Paged 250 at a time in (kick-off, id) order; a cursor resumes strictly after the last event it saw, so an event whose kick-off moves across the cursor during a walk can appear twice or be missed: dedupe by `id` and take a missed event on the next walk. A cursor expires 300 s after it was issued. `region` missing means `uk`.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.discovery.listEvents({
    sport: "tennis",
    region: "uk",
    commenceTimeFrom: "2026-09-17T12:00:00Z",
    commenceTimeTo: "2026-09-17T23:59:59Z",
  });
  // TODO: Handle 'response' of type V2EventsResponseListEvents
} catch (err) {
  // TODO: Handle 'err' of type Discovery.ListEventsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.discovery
  .listEvents({
    sport: "tennis",
    region: "uk",
    commenceTimeFrom: "2026-09-17T12:00:00Z",
    commenceTimeTo: "2026-09-17T23:59:59Z",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type V2EventsResponseListEvents
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>sport</code> | <code>string</code> | Required: a sport key or a prefix of one as `/v2/sports` lists them. Missing is 400 `missing_param`; unknown 400 `unknown_sport` with `valid`. |
| <code>region?</code> | <code>string</code> | ONE lowercase region code (`/v2/regions` lists yours). Missing means `uk`: on a data route only when your key covers `uk`, else 400 `region_required` naming a code your key has; on discovery and keyless routes always. A comma list, the parameter sent twice or an uppercase code is 400 `bad_request`; an unknown code, or one with no live bookmaker here, is 404 `unknown_region`. |
| <code>format?</code> | <code>[FormatVariantXdiqbb](src/models/format-variant-xdiqbb.ts)</code> | `envelope` (default): `{meta, data}`. `bare`: the `data` array alone, `meta` moved to `X-*` headers. |
| <code>dateFormat?</code> | <code>[DateFormatVariantYtqjes](src/models/date-format-variant-ytqjes.ts)</code> | `iso` (default, ISO-8601 UTC) or `unix` (integer epoch seconds) for `commence_time`, `processed_at` and `last_update`. `standard` and `dutching` serve iso only: anything else is 400. |
| <code>cursor?</code> | <code>string</code> | The previous page's `meta.next_cursor` (or `X-Next-Cursor`). A cursor is bound to no account and expires 300 s after it was issued: 400 `cursor expired: start again from the first page`; any other shape 400 `cursor not recognised: start again from the first page`. |
| <code>eventIds?</code> | <code>string</code> | Comma-separated, at most 50 event ids. |
| <code>commenceTimeFrom?</code> | <code>string</code> | Events kicking off at or after this ISO-8601 instant (no offset = UTC; a fraction of a second rounds up). Not ISO-8601 is 400; on the matched boards a From after To is 400. |
| <code>commenceTimeTo?</code> | <code>string</code> | Events kicking off at or before this ISO-8601 instant (no offset = UTC). |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.discovery.listEvents(request)`

- **OnSuccess**: <code>[V2EventsResponseListEvents](src/models/unions/v2-events-response-list-events.ts)</code>
- **OnError**: throws <code>[Discovery.ListEventsError](src/resources/discovery.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.discovery.listEvents(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;V2EventsResponseListEvents, Discovery.ListEventsError&gt;</code>, with `result.value` of type <code>[V2EventsResponseListEvents](src/models/unions/v2-events-response-list-events.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[OddsrelayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listRegions(options?: RequestOptions): ApiPromise&lt;Regions, Discovery.ListRegionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

The regions your key covers that have live bookmakers here, with each region's exchanges and coverage model. Free.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.discovery.listRegions();
  // TODO: Handle 'response' of type Regions
} catch (err) {
  // TODO: Handle 'err' of type Discovery.ListRegionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.discovery.listRegions().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Regions
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.discovery.listRegions()`

- **OnSuccess**: <code>[Regions](src/models/regions.ts)</code>
- **OnError**: throws <code>[Discovery.ListRegionsError](src/resources/discovery.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.discovery.listRegions().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Regions, Discovery.ListRegionsError&gt;</code>, with `result.value` of type <code>[Regions](src/models/regions.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[OddsrelayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listSports(request?: Discovery.ListSportsRequest, options?: RequestOptions): ApiPromise&lt;V2SportsResponseListSports, Discovery.ListSportsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Every competition on the matched boards, grouped, with the market keys seen under each. Free. Paged 250 rows at a time in (group, key) order; a cursor expires 300 s after it was issued. `region` missing means `uk`; discovery is not scoped to your key's regions.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.discovery.listSports({ region: "uk" });
  // TODO: Handle 'response' of type V2SportsResponseListSports
} catch (err) {
  // TODO: Handle 'err' of type Discovery.ListSportsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.discovery.listSports({ region: "uk" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type V2SportsResponseListSports
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>region?</code> | <code>string</code> | ONE lowercase region code (`/v2/regions` lists yours). Missing means `uk`: on a data route only when your key covers `uk`, else 400 `region_required` naming a code your key has; on discovery and keyless routes always. A comma list, the parameter sent twice or an uppercase code is 400 `bad_request`; an unknown code, or one with no live bookmaker here, is 404 `unknown_region`. |
| <code>format?</code> | <code>[FormatVariantXdiqbb](src/models/format-variant-xdiqbb.ts)</code> | `envelope` (default): `{meta, data}`. `bare`: the `data` array alone, `meta` moved to `X-*` headers. |
| <code>dateFormat?</code> | <code>[DateFormatVariantYtqjes](src/models/date-format-variant-ytqjes.ts)</code> | `iso` (default, ISO-8601 UTC) or `unix` (integer epoch seconds) for `commence_time`, `processed_at` and `last_update`. `standard` and `dutching` serve iso only: anything else is 400. |
| <code>cursor?</code> | <code>string</code> | The previous page's `meta.next_cursor` (or `X-Next-Cursor`). A cursor is bound to no account and expires 300 s after it was issued: 400 `cursor expired: start again from the first page`; any other shape 400 `cursor not recognised: start again from the first page`. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.discovery.listSports(request)`

- **OnSuccess**: <code>[V2SportsResponseListSports](src/models/unions/v2-sports-response-list-sports.ts)</code>
- **OnError**: throws <code>[Discovery.ListSportsError](src/resources/discovery.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.discovery.listSports(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;V2SportsResponseListSports, Discovery.ListSportsError&gt;</code>, with `result.value` of type <code>[V2SportsResponseListSports](src/models/unions/v2-sports-response-list-sports.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[OddsrelayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## HistoricalApi

> Source: [HistoricalApi](src/resources/historical-api.ts)

<details>
<summary><code>getHistoricalClosing(request: HistoricalApi.GetHistoricalClosingRequest, options?: RequestOptions): ApiPromise&lt;V2HistoricalClosingResponse, HistoricalApi.GetHistoricalClosingError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

For every event that started on the UTC day `date` in `sports` — matched against the event's held `sport_key` (the key or its start), as on the snapshot route, and never against `competition_key` or a sport name (`football` selects nothing, `soccer` all of soccer) — (bookmakers and exchanges — `bookmakersOnly=true`: bookmakers alone; BETDAQ never): each bookmaker's each outcome's line on the event's kick-off day (UTC) up to kick-off — when it was first seen that day and its price then (`open_at`, `open_price`: 00:00 if it was already listed; `first_seen` is the same instant), its last state before kick-off (`close_at`, `close_price`), its `high` and `low` and how many times it moved (`moves`) over that day up to kick-off, when it was `last_seen`, and whether it was still on the board after kick-off (`inplay_seen`); `ord` numbers outcomes of one name in one market. Each event names itself as the snapshot does (its held `sport_key`/`sport_title`, a race's `venue` — the proven course on days before the archive recorded one — or a teamless event's `event_name`). Nested as the raw board nests (event > bookmakers > markets > outcomes); paged by event (sport, kick-off, id), at most 50 events a page. A day's closing lines are cut the night after it (the release lag).

**Checks, in this order** (the live feed's own): the per-address shield, the key, the flood cap, a suspended account, a browser key's website, the API version; `region` (uk or one international code; outside the regions your key reads 403 `region_not_in_scope`), `historical` in the key; the parameters (each one this route reads, once) and their values; the instant(s); the venues (400 unknown, 403 outside your plan, 403 `exchange_history_unavailable` for any exchange while exchange history is switched off; `bookmakersOnly=true` beside an exchange filter is 400); your account's scope (403 with `valid`; a sport, market or venue left out is the scope's list); `quote=true`; the price (402).

**Price**: /v2/pricing `regions.uk.historical.closing` (an international `region`: its own `regions..historical.closing`) tokens a page with events; a page with none, a 304 and `quote=true` are free. Free closing: at the owner's setting /v2/pricing `regions.uk.historical.free_closing_days` (N), closing lines from the last N complete UTC days before the archive's newest day cost 0 on this route — off today (N is 0); the closing files keep their price.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.historicalApi.getHistoricalClosing({
    date: "2026-10-16",
    sports: "soccer,tennis",
    bookmakers: "bet365,william_hill",
    exchanges: "betfair_exchange",
    markets: "h2h,over_under",
    quote: "true",
  });
  // TODO: Handle 'response' of type V2HistoricalClosingResponse
} catch (err) {
  // TODO: Handle 'err' of type HistoricalApi.GetHistoricalClosingError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.historicalApi
  .getHistoricalClosing({
    date: "2026-10-16",
    sports: "soccer,tennis",
    bookmakers: "bet365,william_hill",
    exchanges: "betfair_exchange",
    markets: "h2h,over_under",
    quote: "true",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type V2HistoricalClosingResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>date</code> | <code>string</code> (date) | A UTC day, `YYYY-MM-DD`, from 2026-10-15 (the recorded data starts 2026-10-17) to the day of the archive's newest instant (a later day is 400 `date_out_of_range`, with `latest`): a day's closing lines are cut the night after it. |
| <code>sports</code> | <code>string</code> | Comma list, up to 20: a sport key or the start of one (`soccer`, `soccer_premier_league`), matched against each event's `sport_key`, never its `competition_key`; on the snapshot route a sport name (`football`) too. Required (The Odds API's historical snapshots are per sport too). |
| <code>region?</code> | <code>[RegionVariantVqsiro](src/models/region-variant-vqsiro.ts)</code> | `uk`, the archive's own region (default), or one international code. Each of the 20 international codes is its own archive of its own venues: bookmakers, and in `ca` also STX (`stx_ca`, Ontario's betting exchange, as /v2/odds/raw serves it there: its back prices under each market's key, its lay prices under `<key>_lay`; `bookmakersOnly=true` leaves it out, and a file's `bookmakers_only` says whether the file holds its rows), recorded from 2026-11-16T05:50Z, the lane's first checkpoint (its first day 2026-11-16: an instant before that day is 400 `date_out_of_range` with `earliest` 2026-11-16T00:00:00.000Z, one inside it before the first checkpoint 404 `no_history`), `gr` from its switch-on at 2026-11-16T18:19Z (a `gr` page asked for before it is empty, and free), with uk's tiers, release lag and rules. Outside the regions your key reads: 403 `region_not_in_scope`; any other code is 404 `unknown_region`. |
| <code>bookmakers?</code> | <code>string</code> | Comma list of bookmaker keys (`/v2/bookmakers`), up to 40; none = every bookmaker. An exchange here is 400 naming `exchanges`. |
| <code>exchanges?</code> | <code>string</code> | Comma list of exchange keys (`/v2/bookmakers`), up to 4. While exchange history is switched off, any exchange here is 403 `exchange_history_unavailable`; beside `bookmakersOnly=true` it is 400. |
| <code>markets?</code> | <code>string</code> | Comma list of raw's market keys (`h2h`, `over_under`, `handicap`, …; never the matched boards' `totals`), up to 20: a key raw does not carry matches nothing, and venues and markets outside it are left out. |
| <code>exchangesOnly?</code> | <code>[ExchangesOnlyVariantOmqhuy](src/models/exchanges-only-variant-omqhuy.ts)</code> | `true`: exchanges alone. While exchange history is switched off, `true` is 403 `exchange_history_unavailable`; beside `bookmakersOnly=true` it is 400. |
| <code>bookmakersOnly?</code> | <code>[BookmakersOnlyVariantByvjxx](src/models/bookmakers-only-variant-byvjxx.ts)</code> | `true`: bookmakers alone, no exchange — the answer this route gave before exchanges were added. Default `false` (bookmakers and exchanges; BETDAQ never). `true` or `false`, else 400; `true` beside `exchanges` or `exchangesOnly=true` is 400. |
| <code>limit?</code> | <code>number</code> | Events per page, 1-50 (default 50): the page one price buys.<br>**Default**: 50 |
| <code>cursor?</code> | <code>string</code> | The previous page's `meta.next_cursor` (or `X-Next-Cursor`). A cursor is bound to no account and expires 300 s after it was issued: 400 `cursor expired: start again from the first page`; any other shape 400 `cursor not recognised: start again from the first page`. |
| <code>quote?</code> | <code>string</code> | `true` (also `1`, `yes`, `on`): price this exact request instead of serving it. 200 `{cost, remaining, rate_card}`, free, every check before the price still applies; any other value is an ordinary request. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.historicalApi.getHistoricalClosing(request)`

- **OnSuccess**: <code>[V2HistoricalClosingResponse](src/models/unions/v2-historical-closing-response.ts)</code>
- **OnError**: throws <code>[HistoricalApi.GetHistoricalClosingError](src/resources/historical-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.historicalApi.getHistoricalClosing(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;V2HistoricalClosingResponse, HistoricalApi.GetHistoricalClosingError&gt;</code>, with `result.value` of type <code>[V2HistoricalClosingResponse](src/models/unions/v2-historical-closing-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[OddsrelayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getHistoricalEventOdds(request: HistoricalApi.GetHistoricalEventOddsRequest, options?: RequestOptions): ApiPromise&lt;V2HistoricalEventsOddsResponse, HistoricalApi.GetHistoricalEventOddsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Every price change of one event from `from` to `to` (at most 24 hours), bookmakers and exchanges (`bookmakersOnly=true`: bookmakers alone; BETDAQ never), as rows: first the event's prices at `from`, then one row per outcome per board version it changed in, in time order. Ids merged with the event are followed too (`meta.ids`). A recording gap is listed in `meta.gaps`. Fold the rows in order to hold the event's prices at any instant of the window. Pages by `cursor`, at most 5,000 rows a page (a page never splits a board version, so it can hold a few more). THE RELEASE LAG: history is released a UTC day at a time, cut the night after the day; the newest instant served is the archive's newest checkpoint's board version plus one hour, and a later one is 400 `date_out_of_range` with `latest`.

**Checks, in this order** (the live feed's own): the per-address shield, the key, the flood cap, a suspended account, a browser key's website, the API version; `region` (uk or one international code; outside the regions your key reads 403 `region_not_in_scope`), `historical` in the key; the parameters (each one this route reads, once) and their values; the instant(s); the venues (400 unknown, 403 outside your plan, 403 `exchange_history_unavailable` for any exchange while exchange history is switched off; `bookmakersOnly=true` beside an exchange filter is 400); your account's scope (403 with `valid`; a sport, market or venue left out is the scope's list); `quote=true`; the price (402); the event's sport inside your account's scope (403 `sport_not_in_plan`).

**Price**: /v2/pricing `regions.uk.historical.event` (an international `region`: its own `regions..historical.event`) tokens a page with rows; a page with none, a 304 and `quote=true` are free.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.historicalApi.getHistoricalEventOdds({
    id: "some example string",
    from: new Date(Date.UTC(2026, 9, 16, 12, 0, 0)),
    to: new Date(Date.UTC(2026, 9, 16, 21, 0, 0)),
    bookmakers: "bet365,william_hill",
    exchanges: "betfair_exchange",
    markets: "h2h,over_under",
    quote: "true",
  });
  // TODO: Handle 'response' of type V2HistoricalEventsOddsResponse
} catch (err) {
  // TODO: Handle 'err' of type HistoricalApi.GetHistoricalEventOddsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.historicalApi
  .getHistoricalEventOdds({
    id: "some example string",
    from: new Date(Date.UTC(2026, 9, 16, 12, 0, 0)),
    to: new Date(Date.UTC(2026, 9, 16, 21, 0, 0)),
    bookmakers: "bet365,william_hill",
    exchanges: "betfair_exchange",
    markets: "h2h,over_under",
    quote: "true",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type V2HistoricalEventsOddsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The event id (an id since merged away answers as its survivor). |
| <code>from</code> | <code>Date</code> (date-time) | The window's start, ISO-8601 to the millisecond, from 2026-10-15T00:00:00Z (the recorded data starts 2026-10-17T00:00:00Z) to the archive's newest instant. |
| <code>to?</code> | <code>Date</code> (date-time) | The window's end (default: `from` + 24 h, or the archive's newest instant if that is earlier). At most 24 hours after `from`, and never after the archive's newest instant (400 `date_out_of_range`, with `latest`). |
| <code>region?</code> | <code>[RegionVariantVqsiro](src/models/region-variant-vqsiro.ts)</code> | `uk`, the archive's own region (default), or one international code. Each of the 20 international codes is its own archive of its own venues: bookmakers, and in `ca` also STX (`stx_ca`, Ontario's betting exchange, as /v2/odds/raw serves it there: its back prices under each market's key, its lay prices under `<key>_lay`; `bookmakersOnly=true` leaves it out, and a file's `bookmakers_only` says whether the file holds its rows), recorded from 2026-11-16T05:50Z, the lane's first checkpoint (its first day 2026-11-16: an instant before that day is 400 `date_out_of_range` with `earliest` 2026-11-16T00:00:00.000Z, one inside it before the first checkpoint 404 `no_history`), `gr` from its switch-on at 2026-11-16T18:19Z (a `gr` page asked for before it is empty, and free), with uk's tiers, release lag and rules. Outside the regions your key reads: 403 `region_not_in_scope`; any other code is 404 `unknown_region`. |
| <code>oddsFormat?</code> | <code>[OddsFormatVariantAcddzc](src/models/odds-format-variant-acddzc.ts)</code> | `decimal` (default) or `american` (a signed integer; null for a price at or below 1.0). `standard` and `dutching` serve decimal only: anything else is 400. |
| <code>bookmakers?</code> | <code>string</code> | Comma list of bookmaker keys (`/v2/bookmakers`), up to 40; none = every bookmaker. An exchange here is 400 naming `exchanges`. |
| <code>exchanges?</code> | <code>string</code> | Comma list of exchange keys (`/v2/bookmakers`), up to 4. While exchange history is switched off, any exchange here is 403 `exchange_history_unavailable`; beside `bookmakersOnly=true` it is 400. |
| <code>markets?</code> | <code>string</code> | Comma list of raw's market keys (`h2h`, `over_under`, `handicap`, …; never the matched boards' `totals`), up to 20: a key raw does not carry matches nothing, and venues and markets outside it are left out. |
| <code>exchangesOnly?</code> | <code>[ExchangesOnlyVariantOmqhuy](src/models/exchanges-only-variant-omqhuy.ts)</code> | `true`: exchanges alone. While exchange history is switched off, `true` is 403 `exchange_history_unavailable`; beside `bookmakersOnly=true` it is 400. |
| <code>bookmakersOnly?</code> | <code>[BookmakersOnlyVariantByvjxx](src/models/bookmakers-only-variant-byvjxx.ts)</code> | `true`: bookmakers alone, no exchange — the answer this route gave before exchanges were added. Default `false` (bookmakers and exchanges; BETDAQ never). `true` or `false`, else 400; `true` beside `exchanges` or `exchangesOnly=true` is 400. |
| <code>limit?</code> | <code>number</code> | Rows per page, 1-5000 (default 5000): the page one price buys. A page never splits one board version, so it can hold a few more.<br>**Default**: 5000 |
| <code>cursor?</code> | <code>string</code> | The previous page's `meta.next_cursor` (or `X-Next-Cursor`). A cursor is bound to no account and expires 300 s after it was issued: 400 `cursor expired: start again from the first page`; any other shape 400 `cursor not recognised: start again from the first page`. |
| <code>quote?</code> | <code>string</code> | `true` (also `1`, `yes`, `on`): price this exact request instead of serving it. 200 `{cost, remaining, rate_card}`, free, every check before the price still applies; any other value is an ordinary request. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.historicalApi.getHistoricalEventOdds(request)`

- **OnSuccess**: <code>[V2HistoricalEventsOddsResponse](src/models/unions/v2-historical-events-odds-response.ts)</code>
- **OnError**: throws <code>[HistoricalApi.GetHistoricalEventOddsError](src/resources/historical-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.historicalApi.getHistoricalEventOdds(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;V2HistoricalEventsOddsResponse, HistoricalApi.GetHistoricalEventOddsError&gt;</code>, with `result.value` of type <code>[V2HistoricalEventsOddsResponse](src/models/unions/v2-historical-events-odds-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[OddsrelayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getHistoricalFile(request: HistoricalApi.GetHistoricalFileRequest, options?: RequestOptions): ApiPromise&lt;BinaryContent, HistoricalApi.GetHistoricalFileError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

The file's bytes, `application/gzip` (a gzip CSV: save it as it comes, do not decompress in transit), with `Content-Disposition: attachment`; every bookmaker and exchange of its sport (BETDAQ never; its listing's `bookmakers_only` says whether it holds bookmakers alone). A day file never changes once cut, so it is sent with a long private cache, `Cache-Control: private, max-age=86400, immutable` (a re-cut changes its `ETag`). A day before 2026-10-15 is 400 `date_out_of_range`; an unknown file 404 `not_found`. A day file holds every bookmaker and market of its sport, so an account whose scope narrows `historical`, or whose plan names a bookmaker list, is 403 `files_need_whole_scope` (contact OddsRelay to arrange files). THE DOWNLOAD CAP: a download is sent at a capped rate, and only so many run at once for an account and in all; one more is 429 `too_many_downloads` with `Retry-After`, answered at once (it never waits): retry after that many seconds.

**Price**: /v2/pricing `regions.uk.historical.file_per_mb` (an international `region`: its own `regions..historical.file_per_mb`) tokens per started 1,000,000 bytes served (the listing's `size`); `quote=true` prices it, free; a 304 is free.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.historicalApi.getHistoricalFile({
    tier: TierGetHistoricalFile.Closing,
    sport: "some example string",
    file: "2026-10-16.csv.gz",
    quote: "true",
  });
  // TODO: Handle 'response' of type BinaryContent
} catch (err) {
  // TODO: Handle 'err' of type HistoricalApi.GetHistoricalFileError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.historicalApi
  .getHistoricalFile({
    tier: TierGetHistoricalFile.Closing,
    sport: "some example string",
    file: "2026-10-16.csv.gz",
    quote: "true",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BinaryContent
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>tier</code> | <code>[TierGetHistoricalFile](src/models/tier-get-historical-file.ts)</code> | `closing`, `60s` and `changes` nightly; `5s` and `1s` where cut by arrangement. |
| <code>sport</code> | <code>string</code> | - |
| <code>file</code> | <code>string</code> | - |
| <code>region?</code> | <code>[RegionVariantVqsiro](src/models/region-variant-vqsiro.ts)</code> | `uk`, the archive's own region (default), or one international code. Each of the 20 international codes is its own archive of its own venues: bookmakers, and in `ca` also STX (`stx_ca`, Ontario's betting exchange, as /v2/odds/raw serves it there: its back prices under each market's key, its lay prices under `<key>_lay`; `bookmakersOnly=true` leaves it out, and a file's `bookmakers_only` says whether the file holds its rows), recorded from 2026-11-16T05:50Z, the lane's first checkpoint (its first day 2026-11-16: an instant before that day is 400 `date_out_of_range` with `earliest` 2026-11-16T00:00:00.000Z, one inside it before the first checkpoint 404 `no_history`), `gr` from its switch-on at 2026-11-16T18:19Z (a `gr` page asked for before it is empty, and free), with uk's tiers, release lag and rules. Outside the regions your key reads: 403 `region_not_in_scope`; any other code is 404 `unknown_region`. |
| <code>quote?</code> | <code>string</code> | `true` (also `1`, `yes`, `on`): price this exact request instead of serving it. 200 `{cost, remaining, rate_card}`, free, every check before the price still applies; any other value is an ordinary request. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.historicalApi.getHistoricalFile(request)`

- **OnSuccess**: <code>BinaryContent</code>
- **OnError**: throws <code>[HistoricalApi.GetHistoricalFileError](src/resources/historical-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.historicalApi.getHistoricalFile(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BinaryContent, HistoricalApi.GetHistoricalFileError&gt;</code>, with `result.value` of type <code>BinaryContent</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[OddsrelayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getHistoricalRaw(request: HistoricalApi.GetHistoricalRawRequest, options?: RequestOptions): ApiPromise&lt;V2HistoricalOddsRawResponse, HistoricalApi.GetHistoricalRawError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

`/v2/odds/raw` as it was served at `date`, bookmakers and exchanges (`bookmakersOnly=true`: bookmakers alone; BETDAQ never): the same envelope and the same event objects, cut to `sports` and paged the same way (by kick-off, then id; at most 250 events a page), plus `historical`, `timestamp` (the board version used: the latest at or before `date`), `previous_timestamp`, `next_timestamp` and `complete`. `sport_key`, `sport_title` and `competition_key` are the ones the live feed served the event: its first league and competition, held for the event's life (an event last served before 2026-11-13 12:45 UTC has none held: its league as recorded and `competition_key` null). The `sports` filter selects on `sport_key` (the key or its start) and the sport name (`football`), not on `competition_key` as the live feed's does: to get one competition, ask its league's key and keep the events whose `competition_key` is the competition's — the English Premier League is `sports=soccer_premier_league` (every league named Premier League: 56 events at 2026-11-16T12:00:00Z, the 21 English ones with `competition_key` `soccer_english_premier_league`), or `sports=soccer` for every league its events were first served under. An event last served before 2026-11-13 12:45 UTC has `competition_key` null. A race names its course (`venue`) as the live feed spells it; one recorded before 2026-11-13 12:49 UTC carries it only where the archive proves it (23,035 of 24,262 races 2026-10-15 to 2026-11-12; the rest carry no `venue`). `previous_ids` are the merges known at that instant. Served gzip only. THE RELEASE LAG: history is released a UTC day at a time, cut the night after the day; the newest instant served is the archive's newest checkpoint's board version plus one hour, and a later one is 400 `date_out_of_range` with `latest`.

**Checks, in this order** (the live feed's own): the per-address shield, the key, the flood cap, a suspended account, a browser key's website, the API version; `region` (uk or one international code; outside the regions your key reads 403 `region_not_in_scope`), `historical` in the key; the parameters (each one this route reads, once) and their values; the instant(s); the venues (400 unknown, 403 outside your plan, 403 `exchange_history_unavailable` for any exchange while exchange history is switched off; `bookmakersOnly=true` beside an exchange filter is 400); your account's scope (403 with `valid`; a sport, market or venue left out is the scope's list); `quote=true`; the price (402).

**Price**: /v2/pricing `regions.uk.historical.snapshot` (an international `region`: its own `regions..historical.snapshot`) tokens a page with events; a page with none, a 304 and `quote=true` are free.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.historicalApi.getHistoricalRaw({
    date: new Date(Date.UTC(2026, 9, 16, 19, 45, 0)),
    sports: "soccer,tennis",
    bookmakers: "bet365,william_hill",
    exchanges: "betfair_exchange",
    markets: "h2h,over_under",
    quote: "true",
    acceptEncoding: "gzip",
  });
  // TODO: Handle 'response' of type V2HistoricalOddsRawResponse
} catch (err) {
  // TODO: Handle 'err' of type HistoricalApi.GetHistoricalRawError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.historicalApi
  .getHistoricalRaw({
    date: new Date(Date.UTC(2026, 9, 16, 19, 45, 0)),
    sports: "soccer,tennis",
    bookmakers: "bet365,william_hill",
    exchanges: "betfair_exchange",
    markets: "h2h,over_under",
    quote: "true",
    acceptEncoding: "gzip",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type V2HistoricalOddsRawResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>date</code> | <code>Date</code> (date-time) | The instant, ISO-8601 to the millisecond (`Z` or an offset; a naive value is UTC). The board served is the board version at or before it. From 2026-10-15T00:00:00Z (the recorded data starts 2026-10-17T00:00:00Z: earlier is 404 `no_history`) to the archive's newest instant — its newest checkpoint's board version plus one hour (checkpoints are cut nightly for the previous UTC day), else 400 `date_out_of_range` (with `earliest` and `latest`). Send a reply's `next_timestamp` or `previous_timestamp` back as `date` to step version by version. |
| <code>sports</code> | <code>string</code> | Comma list, up to 20: a sport key or the start of one (`soccer`, `soccer_premier_league`), matched against each event's `sport_key`, never its `competition_key`; on the snapshot route a sport name (`football`) too. Required (The Odds API's historical snapshots are per sport too). |
| <code>region?</code> | <code>[RegionVariantVqsiro](src/models/region-variant-vqsiro.ts)</code> | `uk`, the archive's own region (default), or one international code. Each of the 20 international codes is its own archive of its own venues: bookmakers, and in `ca` also STX (`stx_ca`, Ontario's betting exchange, as /v2/odds/raw serves it there: its back prices under each market's key, its lay prices under `<key>_lay`; `bookmakersOnly=true` leaves it out, and a file's `bookmakers_only` says whether the file holds its rows), recorded from 2026-11-16T05:50Z, the lane's first checkpoint (its first day 2026-11-16: an instant before that day is 400 `date_out_of_range` with `earliest` 2026-11-16T00:00:00.000Z, one inside it before the first checkpoint 404 `no_history`), `gr` from its switch-on at 2026-11-16T18:19Z (a `gr` page asked for before it is empty, and free), with uk's tiers, release lag and rules. Outside the regions your key reads: 403 `region_not_in_scope`; any other code is 404 `unknown_region`. |
| <code>format?</code> | <code>[FormatVariantXdiqbb](src/models/format-variant-xdiqbb.ts)</code> | `envelope` (default): `{meta, data}`. `bare`: the `data` array alone, `meta` moved to `X-*` headers. |
| <code>oddsFormat?</code> | <code>[OddsFormatVariantAcddzc](src/models/odds-format-variant-acddzc.ts)</code> | `decimal` (default) or `american` (a signed integer; null for a price at or below 1.0). `standard` and `dutching` serve decimal only: anything else is 400. |
| <code>dateFormat?</code> | <code>[DateFormatGetHistoricalRaw](src/models/date-format-get-historical-raw.ts)</code> | `iso` (default, ISO-8601 UTC) or `unix` (integer epoch seconds) for `commence_time`, `processed_at`, `last_update`, and raw's `meta.removed_since` and `meta.removed[].at`. `standard` and `dutching` serve iso only: anything else is 400. |
| <code>bookmakers?</code> | <code>string</code> | Comma list of bookmaker keys (`/v2/bookmakers`), up to 40; none = every bookmaker. An exchange here is 400 naming `exchanges`. |
| <code>exchanges?</code> | <code>string</code> | Comma list of exchange keys (`/v2/bookmakers`), up to 4. While exchange history is switched off, any exchange here is 403 `exchange_history_unavailable`; beside `bookmakersOnly=true` it is 400. |
| <code>markets?</code> | <code>string</code> | Comma list of raw's market keys (`h2h`, `over_under`, `handicap`, …; never the matched boards' `totals`), up to 20: a key raw does not carry matches nothing, and venues and markets outside it are left out. |
| <code>eventIds?</code> | <code>string</code> | Comma list of event ids, up to 50; an id merged away by then answers as its survivor. |
| <code>exchangesOnly?</code> | <code>[ExchangesOnlyVariantOmqhuy](src/models/exchanges-only-variant-omqhuy.ts)</code> | `true`: exchanges alone. While exchange history is switched off, `true` is 403 `exchange_history_unavailable`; beside `bookmakersOnly=true` it is 400. |
| <code>bookmakersOnly?</code> | <code>[BookmakersOnlyVariantByvjxx](src/models/bookmakers-only-variant-byvjxx.ts)</code> | `true`: bookmakers alone, no exchange — the answer this route gave before exchanges were added. Default `false` (bookmakers and exchanges; BETDAQ never). `true` or `false`, else 400; `true` beside `exchanges` or `exchangesOnly=true` is 400. |
| <code>includeLiquidity?</code> | <code>[IncludeLiquidityGetHistoricalRaw](src/models/include-liquidity-get-historical-raw.ts)</code> | `false`: leave out an exchange's stakes, `available` beside its `lay_price` and `back_available` beside its back price. Default `true`. `true` or `false`, else 400. |
| <code>limit?</code> | <code>number</code> | Events per page, 1-250 (default and maximum 250): the page one price buys.<br>**Default**: 250 |
| <code>cursor?</code> | <code>string</code> | The previous page's `meta.next_cursor` (or `X-Next-Cursor`). A cursor is bound to no account and expires 300 s after it was issued: 400 `cursor expired: start again from the first page`; any other shape 400 `cursor not recognised: start again from the first page`. |
| <code>quote?</code> | <code>string</code> | `true` (also `1`, `yes`, `on`): price this exact request instead of serving it. 200 `{cost, remaining, rate_card}`, free, every check before the price still applies; any other value is an ordinary request. |
| <code>acceptEncoding</code> | <code>string</code> | Send `gzip`; with curl, `--compressed` sends it and decompresses the reply. The raw board answers a request that refuses gzip (`identity` alone, as Python's `urllib` sends by default, or `gzip;q=0` or `*;q=0`) with 400 `bad_request`, message `add Accept-Encoding: gzip; with curl use --compressed`. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.historicalApi.getHistoricalRaw(request)`

- **OnSuccess**: <code>[V2HistoricalOddsRawResponse](src/models/unions/v2-historical-odds-raw-response.ts)</code>
- **OnError**: throws <code>[HistoricalApi.GetHistoricalRawError](src/resources/historical-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.historicalApi.getHistoricalRaw(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;V2HistoricalOddsRawResponse, HistoricalApi.GetHistoricalRawError&gt;</code>, with `result.value` of type <code>[V2HistoricalOddsRawResponse](src/models/unions/v2-historical-odds-raw-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[OddsrelayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listHistoricalFiles(request?: HistoricalApi.ListHistoricalFilesRequest, options?: RequestOptions): ApiPromise&lt;FilesEnvelope, HistoricalApi.ListHistoricalFilesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Betfair's model: the archive cut into one gzip CSV per tier, sport and UTC day, every bookmaker and exchange (BETDAQ never; each file's `bookmakers_only` says whether it holds bookmakers alone) — `closing` (the closing lines), `60s` (the board as it stood at each whole minute) and `changes` (every price change), cut the night after the day (the release lag); `5s` and `1s` (the board as it stood at each 5-second mark or at each second) are cut by arrangement and listed only where a file exists. Each CSV row names its event's `venue` (a race's course) and `event_name` (a teamless event's name) in two columns after `op` (`changes`, `60s`, `5s`, `1s`) or `inplay_seen` (`closing`), empty when the event has neither, from 2026-11-13 (event identity); on 2026-11-13 itself a race carries its course only where it was recorded (from 12:49 UTC, and not on a card listed earlier whose prices did not move after), and no day before carries the columns: an archived file is never rewritten, and the JSON routes (snapshot, event history, closing) serve every course the archive proves for those days. An `in_play` column, where present, stays last. Lists each file with its size and its price; download it from its `url`. Free. A day file holds every bookmaker and market of its sport, so an account whose scope narrows `historical`, or whose plan names a bookmaker list, is 403 `files_need_whole_scope` (contact OddsRelay to arrange files).

**Checks, in this order** (the live feed's own): the per-address shield, the key, the flood cap, a suspended account, a browser key's website, the API version; `region` (uk or one international code; outside the regions your key reads 403 `region_not_in_scope`), `historical` in the key; the parameters (each one this route reads, once); your account's scope or your plan's bookmaker list narrowing it (403 `files_need_whole_scope`); `tier`, then `from` and `to`.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.historicalApi.listHistoricalFiles({ sports: "soccer" });
  // TODO: Handle 'response' of type FilesEnvelope
} catch (err) {
  // TODO: Handle 'err' of type HistoricalApi.ListHistoricalFilesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.historicalApi.listHistoricalFiles({ sports: "soccer" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type FilesEnvelope
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>tier?</code> | <code>[TierListHistoricalFiles](src/models/tier-list-historical-files.ts)</code> | `closing`, `60s`, `5s`, `1s` or `changes`; none = every tier. `closing`, `60s` and `changes` are cut nightly; `5s` and `1s` by arrangement, listed only where a file exists. |
| <code>sports?</code> | <code>string</code> | Comma list: sport directories a value prefixes (or that prefix it). |
| <code>from?</code> | <code>Date</code> (date-time) | Files of this UTC day or later (an ISO-8601 instant). |
| <code>to?</code> | <code>Date</code> (date-time) | Files of this UTC day or earlier (an ISO-8601 instant). |
| <code>region?</code> | <code>[RegionVariantVqsiro](src/models/region-variant-vqsiro.ts)</code> | `uk`, the archive's own region (default), or one international code. Each of the 20 international codes is its own archive of its own venues: bookmakers, and in `ca` also STX (`stx_ca`, Ontario's betting exchange, as /v2/odds/raw serves it there: its back prices under each market's key, its lay prices under `<key>_lay`; `bookmakersOnly=true` leaves it out, and a file's `bookmakers_only` says whether the file holds its rows), recorded from 2026-11-16T05:50Z, the lane's first checkpoint (its first day 2026-11-16: an instant before that day is 400 `date_out_of_range` with `earliest` 2026-11-16T00:00:00.000Z, one inside it before the first checkpoint 404 `no_history`), `gr` from its switch-on at 2026-11-16T18:19Z (a `gr` page asked for before it is empty, and free), with uk's tiers, release lag and rules. Outside the regions your key reads: 403 `region_not_in_scope`; any other code is 404 `unknown_region`. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.historicalApi.listHistoricalFiles(request)`

- **OnSuccess**: <code>[FilesEnvelope](src/models/files-envelope.ts)</code>
- **OnError**: throws <code>[HistoricalApi.ListHistoricalFilesError](src/resources/historical-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.historicalApi.listHistoricalFiles(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;FilesEnvelope, HistoricalApi.ListHistoricalFilesError&gt;</code>, with `result.value` of type <code>[FilesEnvelope](src/models/files-envelope.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[OddsrelayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Odds

> Source: [Odds](src/resources/odds.ts)

<details>
<summary><code>getMatchedBoard(request: Odds.GetMatchedBoardRequest, options?: RequestOptions): ApiPromise&lt;V2OddsResponse, Odds.GetMatchedBoardError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

The six matched boards: each event's bookmaker back prices beside the exchanges' lay prices (`dutching`: back legs that cover every outcome, grouped by `dutch_id`; `each-way` and `extra-place`: each-way terms against win and place lays).

**Checks, in this order** (each refusal is free): the per-address shield, the key, the account's flood cap, a suspended account, a browser key's website, the API version; then `type` (404 `unknown_type`), `region`, the region in the key (403 `region_not_in_scope`), the product in the key (403 `not_in_key_scope`), the product in the region (403 `product_not_in_region`: a region with no exchange serves only dutching and raw); then the parameters: each one this route reads, once; `format`, `oddsFormat` and `dateFormat` values; on `standard` and `dutching` decimal ISO only and gzip accepted (400 `add Accept-Encoding: gzip; with curl use --compressed`); then the filters (400 unknown values, 403 `bookmaker_not_in_region`, then your account's scope: 403 `sport_not_in_plan`, `market_not_in_plan`, `bookmaker_not_in_plan`, `exchange_not_in_plan`; and your plan's bookmaker list), then `quote=true`, the price (402), and the board (503 while it is not ready).

**Filters** cut the whole board's events in order: sport and kick-off, then markets, then back offers by bookmaker and lay offers by exchange; an outcome left with no back or no lay goes, then empty markets and events. `dutching` keeps a dutch only when every leg is a named venue. A filtered reply is priced on its filters (`/v2/pricing`); the kick-off window is never priced.

**Freshness**: `meta.processed_at` and `X-Processed-At` are the board time; `meta.last_seen` is each venue and sport's last read. The API drops no row for age; a venue not read within its own window (at most two minutes) is off the board until its next read.

**Conditional requests**: send the `ETag` back as `If-None-Match`; an unchanged body is a 304 with no body, free. A reply with no events is free.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.odds.getMatchedBoard({
    type: Type2GetMatchedBoard.Standard,
    region: "uk",
    quote: "true",
    sports: "tennis",
    bookmakers: "william_hill",
    exchanges: "betfair_exchange",
    markets: "h2h",
    commenceTimeFrom: "2026-09-17T12:00:00Z",
    commenceTimeTo: "2026-09-17T23:59:59Z",
    acceptEncoding: "gzip",
  });
  // TODO: Handle 'response' of type V2OddsResponse
} catch (err) {
  // TODO: Handle 'err' of type Odds.GetMatchedBoardError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.odds
  .getMatchedBoard({
    type: Type2GetMatchedBoard.Standard,
    region: "uk",
    quote: "true",
    sports: "tennis",
    bookmakers: "william_hill",
    exchanges: "betfair_exchange",
    markets: "h2h",
    commenceTimeFrom: "2026-09-17T12:00:00Z",
    commenceTimeTo: "2026-09-17T23:59:59Z",
    acceptEncoding: "gzip",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type V2OddsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>type</code> | <code>[Type2GetMatchedBoard](src/models/type2-get-matched-board.ts)</code> | A matched board: `standard`, `2up`, `dutching`, `each-way`, `extra-place` or `bog`. The aliases `two-up`, `each_way` and `extra_place` are accepted and served as their canonical slug. Anything else is 404 `unknown_type`. |
| <code>region?</code> | <code>string</code> | ONE lowercase region code (`/v2/regions` lists yours). Missing means `uk`: on a data route only when your key covers `uk`, else 400 `region_required` naming a code your key has; on discovery and keyless routes always. A comma list, the parameter sent twice or an uppercase code is 400 `bad_request`; an unknown code, or one with no live bookmaker here, is 404 `unknown_region`. |
| <code>format?</code> | <code>[FormatVariantXdiqbb](src/models/format-variant-xdiqbb.ts)</code> | `envelope` (default): `{meta, data}`. `bare`: the `data` array alone, `meta` moved to `X-*` headers. |
| <code>oddsFormat?</code> | <code>[OddsFormatVariantAcddzc](src/models/odds-format-variant-acddzc.ts)</code> | `decimal` (default) or `american` (a signed integer; null for a price at or below 1.0). `standard` and `dutching` serve decimal only: anything else is 400. |
| <code>dateFormat?</code> | <code>[DateFormatVariantYtqjes](src/models/date-format-variant-ytqjes.ts)</code> | `iso` (default, ISO-8601 UTC) or `unix` (integer epoch seconds) for `commence_time`, `processed_at` and `last_update`. `standard` and `dutching` serve iso only: anything else is 400. |
| <code>quote?</code> | <code>string</code> | `true` (also `1`, `yes`, `on`): price this exact request instead of serving it. 200 `{cost, remaining, rate_card}`, free, every check before the price still applies; any other value is an ordinary request. |
| <code>sports?</code> | <code>string</code> | Comma-separated, at most 20: a sport key or a prefix of one as `/v2/sports` lists them (`soccer`, `soccer_epl`), lowercased. Unknown is 400 `unknown_sport` with `valid` (the sport key bases). A known value with nothing on the board is an empty 200, free. A value is inside your account's scope when it starts with a scope sport (`soccer_epl` under `soccer`); outside, 403 `sport_not_in_plan` with `valid`; left out, trimmed to the scope. |
| <code>bookmakers?</code> | <code>string</code> | Comma-separated, at most 40: bookmaker keys as `/v2/bookmakers` lists them (a listed name is accepted too). Unknown is 400 `unknown_bookmaker` with `valid`; an exchange here is that 400 naming `exchanges` (on `dutching` both lists take venues of either kind); a venue outside the region is 403 `bookmaker_not_in_region`; one outside your plan's bookmaker list or your account's scope is 403 `bookmaker_not_in_plan` with `valid` (on `dutching`, an exchange outside the scope is 403 `exchange_not_in_plan`). A plan with a bookmaker list, or an account scope, trims a call naming none to that list. |
| <code>exchanges?</code> | <code>string</code> | Comma-separated, at most 4: exchange keys as `/v2/bookmakers` lists them. Unknown is 400 `unknown_exchange` with `valid`; a bookmaker here is that 400 naming `bookmakers`. Outside your account's scope for this product: 403 `exchange_not_in_plan` with `valid`; left out, trimmed to the scope. |
| <code>markets?</code> | <code>string</code> | Comma-separated, at most 20: market keys (`h2h`, `totals`, …; `/v2/sports` rows list the keys seen under each competition). Each product's keys: keyless `/v2/coverage`'s `markets`. Unknown is 400 `unknown_market` with `valid` (this product's keys) and, when another product carries it, `products`; another product's key may instead be accepted and match nothing. Outside your account's scope for this product: 403 `market_not_in_plan` with `valid`; left out, trimmed to the scope. |
| <code>commenceTimeFrom?</code> | <code>string</code> | Events kicking off at or after this ISO-8601 instant (no offset = UTC; a fraction of a second rounds up). Not ISO-8601 is 400; on the matched boards a From after To is 400. |
| <code>commenceTimeTo?</code> | <code>string</code> | Events kicking off at or before this ISO-8601 instant (no offset = UTC). |
| <code>acceptEncoding</code> | <code>string</code> | Send `gzip`; with curl, `--compressed` sends it and decompresses the reply. `standard` and `dutching` answer a request that refuses gzip (`identity` alone, as Python's `urllib` sends by default, or `gzip;q=0` or `*;q=0`) with 400 `bad_request`, message `add Accept-Encoding: gzip; with curl use --compressed`; the other four boards answer it plain. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.odds.getMatchedBoard(request)`

- **OnSuccess**: <code>[V2OddsResponse](src/models/unions/v2-odds-response.ts)</code>
- **OnError**: throws <code>[Odds.GetMatchedBoardError](src/resources/odds.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.odds.getMatchedBoard(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;V2OddsResponse, Odds.GetMatchedBoardError&gt;</code>, with `result.value` of type <code>[V2OddsResponse](src/models/unions/v2-odds-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[OddsrelayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRawBoard(request: Odds.GetRawBoardRequest, options?: RequestOptions): ApiPromise&lt;V2OddsRawResponse, Odds.GetRawBoardError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Every venue's prices per event, one page at a time: bookmakers as `{name, price}`, exchanges quoting a lay side as `{name, back_price, lay_price, available}`. Served gzip only: a request refusing gzip is 400 `add Accept-Encoding: gzip; with curl use --compressed`.

**Checks, in this order**: the per-address shield, the key, the flood cap, a suspended account, a browser key's website, the API version; `region`, the region and `raw` in the key; the parameters (each one this route reads, once) and their values; the filters (400 unknown values, 403 `bookmaker_not_in_region`, 403 `bookmaker_not_in_plan`, then your account's scope: 403 `sport_not_in_plan`, `market_not_in_plan`, `bookmaker_not_in_plan`); `includeLinks` and `includeLiquidity`; `limit`; `cursor`; gzip; the raw board (503 `raw_not_enabled`); the page (503 while it cannot be cut); `quote=true`; the price (402).

**Paging**: pages are ordered by (kick-off, event id) and a cursor resumes strictly after the last event it saw, so an event that leaves the board between pages never restarts the walk. The accepted limit: an event whose kick-off moves across the cursor during a walk can appear twice or be missed. Dedupe by event `id`, and take a missed event on the next walk. A cursor expires 300 s after it was issued.

**Following changes**: walk with `updatedSince` set to the start of your previous walk; `last_update` is when a venue's market last moved (see the schema for what it is not).

**Price**: a page pays its share of the query's price (its prices over all the query's events' prices, at least 1; `eventIds` and `requireBookmakers` narrow the page, never the query), so a whole walk pays the query's price (narrowed by `eventIds` or `requireBookmakers`, only its kept events' share of it); a recent `updatedSince` pays a reduced share. `quote=true` prices this page.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.odds.getRawBoard({
    region: "uk",
    sports: "tennis",
    bookmakers: "betfair_exchange",
    requireBookmakers: "sky_bet,paddy_power,william_hill,ladbrokes,betfred,bet365",
    markets: "h2h",
    commenceTimeFrom: "2026-09-17T12:00:00Z",
    commenceTimeTo: "2026-09-17T23:59:59Z",
    updatedSince: "2026-09-17T02:20:00Z",
    quote: "true",
    acceptEncoding: "gzip",
  });
  // TODO: Handle 'response' of type V2OddsRawResponse
} catch (err) {
  // TODO: Handle 'err' of type Odds.GetRawBoardError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.odds
  .getRawBoard({
    region: "uk",
    sports: "tennis",
    bookmakers: "betfair_exchange",
    requireBookmakers: "sky_bet,paddy_power,william_hill,ladbrokes,betfred,bet365",
    markets: "h2h",
    commenceTimeFrom: "2026-09-17T12:00:00Z",
    commenceTimeTo: "2026-09-17T23:59:59Z",
    updatedSince: "2026-09-17T02:20:00Z",
    quote: "true",
    acceptEncoding: "gzip",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type V2OddsRawResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>region?</code> | <code>string</code> | ONE lowercase region code (`/v2/regions` lists yours). Missing means `uk`: on a data route only when your key covers `uk`, else 400 `region_required` naming a code your key has; on discovery and keyless routes always. A comma list, the parameter sent twice or an uppercase code is 400 `bad_request`; an unknown code, or one with no live bookmaker here, is 404 `unknown_region`. |
| <code>format?</code> | <code>[FormatVariantXdiqbb](src/models/format-variant-xdiqbb.ts)</code> | `envelope` (default): `{meta, data}`. `bare`: the `data` array alone, `meta` moved to `X-*` headers. |
| <code>oddsFormat?</code> | <code>[OddsFormatVariantAcddzc](src/models/odds-format-variant-acddzc.ts)</code> | `decimal` (default) or `american` (a signed integer; null for a price at or below 1.0). `standard` and `dutching` serve decimal only: anything else is 400. |
| <code>dateFormat?</code> | <code>[DateFormatVariantYtqjes](src/models/date-format-variant-ytqjes.ts)</code> | `iso` (default, ISO-8601 UTC) or `unix` (integer epoch seconds) for `commence_time`, `processed_at` and `last_update`. `standard` and `dutching` serve iso only: anything else is 400. |
| <code>sports?</code> | <code>string</code> | Comma-separated, at most 20: a sport key, a prefix of one, or a sport name raw serves, lowercased. Unknown is 400 `unknown_sport` with `valid`. Inside your account's raw scope: a key or prefix starting with a scope sport, a sport name only when it equals one (send `soccer`, not `football`); outside, 403 `sport_not_in_plan` with `valid`; left out, trimmed to the scope. |
| <code>sport?</code> | <code>string</code> | The same as `sports` (what `/v2/events` takes); ignored when `sports` is sent. |
| <code>leagues?</code> | <code>string</code> | Comma-separated, at most 40: competition names (an event's league or `sport_title`), lowercased. Not checked against a catalogue. |
| <code>bookmakers?</code> | <code>string</code> | Comma-separated, at most 40: venue keys of either kind, bookmakers and exchanges, as `/v2/bookmakers` lists them. Unknown is 400 `unknown_bookmaker` with `valid`; outside the region 403 `bookmaker_not_in_region`; outside your plan's bookmaker list or your account's raw scope 403 `bookmaker_not_in_plan` with `valid`. An account scope's raw list is the whole venue list, exchanges included: left out, trimmed to it (so `exchangesOnly=true` keeps only the exchanges it names). |
| <code>requireBookmakers?</code> | <code>string</code> | Comma-separated, at most 40 venue keys, checked as `bookmakers` is (the same 400 and 403 codes). Keeps only the events where EVERY named venue quotes the call's `markets` (with several, at least one of them each), under `exchangesOnly` if set; a venue that lists the event but not the market does not count. `bookmakers` does not narrow this test and `updatedSince` is not part of it: with `updatedSince`, an event carrying every named venue is kept when any venue shown changed, and the page shows only the venues that changed. It narrows events, never venues: every venue the other filters keep is still shown, named or not. `meta.total` and `X-Count` count the events kept. Price: like `eventIds`, it narrows the page and not the query, so a page pays its share of the same call without `requireBookmakers`, and an empty page is free. |
| <code>markets?</code> | <code>string</code> | Comma-separated, at most 20: market keys raw serves. Raw's keys: keyless `/v2/coverage`'s `markets.raw`. Unknown is 400 `unknown_market` with `valid` (raw's keys) and, when another product carries it, `products`. Keeps venues quoting one of them, and only those markets. Outside your account's scope for this product: 403 `market_not_in_plan` with `valid`; left out, trimmed to the scope. |
| <code>eventIds?</code> | <code>string</code> | Comma-separated, at most 50 event ids. Narrows the page, not the query: a page pays its share of the same call without `eventIds`. |
| <code>commenceTimeFrom?</code> | <code>string</code> | Events kicking off at or after this ISO-8601 instant (no offset = UTC; a fraction of a second rounds up). Not ISO-8601 is 400; on the matched boards a From after To is 400. |
| <code>commenceTimeTo?</code> | <code>string</code> | Events kicking off at or before this ISO-8601 instant (no offset = UTC). |
| <code>updatedSince?</code> | <code>string</code> | Exactly `YYYY-MM-DDTHH:MM:SSZ` (any other form is 400). Keeps venues whose `last_update` is at or after it, and the events holding one. The bulk way to follow raw: a recent `updatedSince` pays a reduced share (`/v2/pricing` `recent`). |
| <code>exchangesOnly?</code> | <code>[BookmakersOnlyGetRawBoard](src/models/bookmakers-only-get-raw-board.ts)</code> | `true`: exchanges only. `true` or `false`, else 400. |
| <code>includeLinks?</code> | <code>[BookmakersOnlyVariantQidgfg](src/models/bookmakers-only-variant-qidgfg.ts)</code> | `true`: each venue's `link` (its primary event page; left out when it has none). Default `false`. `true` or `false`, else 400. |
| <code>includeLiquidity?</code> | <code>[BookmakersOnlyVariantVgaztr](src/models/bookmakers-only-variant-vgaztr.ts)</code> | `false`: leave out `available` beside an exchange's `lay_price`. Default `true`. `true` or `false`, else 400. |
| <code>cursor?</code> | <code>string</code> | The previous page's `meta.next_cursor` (or `X-Next-Cursor`). A cursor is bound to no account and expires 300 s after it was issued: 400 `cursor expired: start again from the first page`; any other shape 400 `cursor not recognised: start again from the first page`. |
| <code>limit?</code> | <code>number</code> | Events per page, 1-250 (default and maximum 250). Anything else is 400. |
| <code>quote?</code> | <code>string</code> | `true` (also `1`, `yes`, `on`): price this exact request instead of serving it. 200 `{cost, remaining, rate_card}`, free, every check before the price still applies; any other value is an ordinary request. |
| <code>acceptEncoding</code> | <code>string</code> | Send `gzip`; with curl, `--compressed` sends it and decompresses the reply. The raw board answers a request that refuses gzip (`identity` alone, as Python's `urllib` sends by default, or `gzip;q=0` or `*;q=0`) with 400 `bad_request`, message `add Accept-Encoding: gzip; with curl use --compressed`. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.odds.getRawBoard(request)`

- **OnSuccess**: <code>[V2OddsRawResponse](src/models/unions/v2-odds-raw-response.ts)</code>
- **OnError**: throws <code>[Odds.GetRawBoardError](src/resources/odds.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.odds.getRawBoard(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;V2OddsRawResponse, Odds.GetRawBoardError&gt;</code>, with `result.value` of type <code>[V2OddsRawResponse](src/models/unions/v2-odds-raw-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[OddsrelayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRawEvent(request: Odds.GetRawEventRequest, options?: RequestOptions): ApiPromise&lt;V2OddsEventResponse, Odds.GetRawEventError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

One raw event by id, every venue (a plan with a bookmaker list sees those venues and the region's exchanges; an account scope sees its raw venue list and markets only, no exchange added). Checks: the key and scope as raw, the parameters and their values, the raw board (503 `raw_not_enabled`), the id (404 `unknown_event`), the event's sport in your account's raw scope (403 `sport_not_in_plan`), `quote=true`, the price (402). The price is the whole event's, whatever the scope cuts. Priced by the event's share of the region's raw prices. Gzip unless refused (over 1 kB).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.odds.getRawEvent({ id: "or_evt_da71d5873e85", region: "uk", quote: "true" });
  // TODO: Handle 'response' of type V2OddsEventResponse
} catch (err) {
  // TODO: Handle 'err' of type Odds.GetRawEventError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.odds
  .getRawEvent({ id: "or_evt_da71d5873e85", region: "uk", quote: "true" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type V2OddsEventResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | An event id (`or_evt_…`) from raw, a matched board or `/v2/events`. Not on the raw board now is 404 `unknown_event`. |
| <code>region?</code> | <code>string</code> | ONE lowercase region code (`/v2/regions` lists yours). Missing means `uk`: on a data route only when your key covers `uk`, else 400 `region_required` naming a code your key has; on discovery and keyless routes always. A comma list, the parameter sent twice or an uppercase code is 400 `bad_request`; an unknown code, or one with no live bookmaker here, is 404 `unknown_region`. |
| <code>oddsFormat?</code> | <code>[OddsFormatVariantAcddzc](src/models/odds-format-variant-acddzc.ts)</code> | `decimal` (default) or `american` (a signed integer; null for a price at or below 1.0). `standard` and `dutching` serve decimal only: anything else is 400. |
| <code>dateFormat?</code> | <code>[DateFormatVariantYtqjes](src/models/date-format-variant-ytqjes.ts)</code> | `iso` (default, ISO-8601 UTC) or `unix` (integer epoch seconds) for `commence_time`, `processed_at` and `last_update`. `standard` and `dutching` serve iso only: anything else is 400. |
| <code>includeLinks?</code> | <code>[BookmakersOnlyVariantQidgfg](src/models/bookmakers-only-variant-qidgfg.ts)</code> | `true`: each venue's `link` (its primary event page; left out when it has none). Default `false`. `true` or `false`, else 400. |
| <code>includeLiquidity?</code> | <code>[BookmakersOnlyVariantVgaztr](src/models/bookmakers-only-variant-vgaztr.ts)</code> | `false`: leave out `available` beside an exchange's `lay_price`. Default `true`. `true` or `false`, else 400. |
| <code>quote?</code> | <code>string</code> | `true` (also `1`, `yes`, `on`): price this exact request instead of serving it. 200 `{cost, remaining, rate_card}`, free, every check before the price still applies; any other value is an ordinary request. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.odds.getRawEvent(request)`

- **OnSuccess**: <code>[V2OddsEventResponse](src/models/unions/v2-odds-event-response.ts)</code>
- **OnError**: throws <code>[Odds.GetRawEventError](src/resources/odds.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.odds.getRawEvent(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;V2OddsEventResponse, Odds.GetRawEventError&gt;</code>, with `result.value` of type <code>[V2OddsEventResponse](src/models/unions/v2-odds-event-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[OddsrelayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Service

> Source: [Service](src/resources/service.ts)

<details>
<summary><code>getCoverage(request?: Service.GetCoverageRequest, options?: RequestOptions): ApiPromise&lt;V2CoverageResponse, Service.GetCoverageError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

One document per region, in two views. **Keyless** (no `Authorization` and no `x-api-key` header): per product, each (venue, sport) `live` or `interrupted_24h`, no counts and no times, then `markets`: per product, the market keys it carries, each one a value its `markets` filter takes now; the per-address shield only; `Cache-Control: public, max-age=60` and `Vary: Authorization, X-Api-Key, Accept-Encoding` on a 200; `Access-Control-Allow-Origin: *` on every reply, refusals and errors included. **Keyed** (either header present, even empty: an invalid key is 401): your key's products the region serves, venues with rows now, their `events` and `last_seen`; on an account with a scope, only its products and, per product, the venues and sports it admits (markets are not applied: the document has no market grain; a scope that cannot be applied is 503 `temporarily_unavailable`); free; the flood cap applies. Both: `region` missing means `uk`, gzip over 1 kB unless refused, 503 until the first document is built.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.service.getCoverage({ region: "uk" });
  // TODO: Handle 'response' of type V2CoverageResponse
} catch (err) {
  // TODO: Handle 'err' of type Service.GetCoverageError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.service.getCoverage({ region: "uk" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type V2CoverageResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>region?</code> | <code>string</code> | ONE lowercase region code (`/v2/regions` lists yours). Missing means `uk`: on a data route only when your key covers `uk`, else 400 `region_required` naming a code your key has; on discovery and keyless routes always. A comma list, the parameter sent twice or an uppercase code is 400 `bad_request`; an unknown code, or one with no live bookmaker here, is 404 `unknown_region`. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.service.getCoverage(request)`

- **OnSuccess**: <code>[V2CoverageResponse](src/models/unions/v2-coverage-response.ts)</code>
- **OnError**: throws <code>[Service.GetCoverageError](src/resources/service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.service.getCoverage(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;V2CoverageResponse, Service.GetCoverageError&gt;</code>, with `result.value` of type <code>[V2CoverageResponse](src/models/unions/v2-coverage-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[OddsrelayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getHealth(options?: RequestOptions): ApiPromise&lt;Health, Service.GetHealthError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Each board's `processed_at`, odds age (`age_s`) and event `count`, and a verdict: `degraded` when a board is past the age bound or cannot be served. Always HTTP 200 whatever the verdict. Free. Plain JSON.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.service.getHealth();
  // TODO: Handle 'response' of type Health
} catch (err) {
  // TODO: Handle 'err' of type Service.GetHealthError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.service.getHealth().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Health
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.service.getHealth()`

- **OnSuccess**: <code>[Health](src/models/health.ts)</code>
- **OnError**: throws <code>[Service.GetHealthError](src/resources/service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.service.getHealth().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Health, Service.GetHealthError&gt;</code>, with `result.value` of type <code>[Health](src/models/health.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[OddsrelayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getLiveness(options?: RequestOptions): ApiPromise&lt;string, Service.GetLivenessError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Is the service up. KEYLESS and before every other check. `text/plain`, `Cache-Control: no-store`: the first line is `ok` (200) or `warming` (503), then how many boards can be served and any that cannot. Liveness only: board freshness is `/v2/health` and `/v2/status`.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.service.getLiveness();
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Service.GetLivenessError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.service.getLiveness().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.service.getLiveness()`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Service.GetLivenessError](src/resources/service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.service.getLiveness().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Service.GetLivenessError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[OddsrelayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getOpenApi(options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Service.GetOpenApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This OpenAPI document. KEYLESS: the per-address shield only, a key header is ignored, no token is spent. `ETag` is its SHA-256 (`-gz` on the gzip copy); 304 on a match; gzip unless refused; `Cache-Control: public, max-age=300`; `Access-Control-Allow-Origin: *` on every reply, refusals and errors included. Takes no parameters.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.service.getOpenApi();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Service.GetOpenApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.service.getOpenApi().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.service.getOpenApi()`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Service.GetOpenApiError](src/resources/service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.service.getOpenApi().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Service.GetOpenApiError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[OddsrelayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getSpotlight(request?: Service.GetSpotlightRequest, options?: RequestOptions): ApiPromise&lt;Spotlight, Service.GetSpotlightError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

THE OddsRelay HOME PAGE'S DISPLAY ROUTE, NOT FOR INTEGRATION: build on the matched boards. One live football arbitrage and five back/lay pairs, worked out from the `dutching` and `standard` boards. Each arb leg, and each pair's `back` and `lay`, carries `link`: that venue's page for the event as the board carries it, https only, left out where the board has none; no other field holds a link. `arb`: football `h2h` only, kick-off at least 10 minutes away, one dutch's back legs covering the home team, `Draw` and the away team once each at three different bookmakers, rated 100 lay, at most 125 % and still winning after the exchange's commission (5 % on `betfair_exchange`, 2 % on any other: back × (1 − c) > lay − c), else that outcome shows none; at most one per event, the five with the highest 100 × back ÷ lay, best first; [] when none passes. `selection` is the outcome's name with its line when the name lacks it (`Over 2.5`); a racing pair carries `venue` in place of the teams. `generated_at` is the older board's `processed_at`: the data's age (the reply's own time when no board is held). While boards warm it answers `arb` null and `pairs` [] in a 200. KEYLESS: the per-address shield only, a key header is ignored, no token is spent. `Cache-Control: public, max-age=10`; `ETag` the content label, 304 on a match; `Access-Control-Allow-Origin: *` on every reply, refusals and errors included. Plain JSON (never gzip).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.service.getSpotlight({ region: "uk" });
  // TODO: Handle 'response' of type Spotlight
} catch (err) {
  // TODO: Handle 'err' of type Service.GetSpotlightError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.service.getSpotlight({ region: "uk" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Spotlight
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>region?</code> | <code>string</code> | ONE lowercase region code (`/v2/regions` lists yours). Missing means `uk`: on a data route only when your key covers `uk`, else 400 `region_required` naming your account's home region or another code your key reads; on discovery and keyless routes always. A comma list is 400 `bad_request` on every route but `/v2/odds/raw` (which reads a list of international codes as one board: see its `region`); the parameter sent twice or an uppercase code is 400 `bad_request` on every route; an unknown code, or one with no live bookmaker here, is 404 `unknown_region`; on a data route, a known code that does not serve the route's product is 403 `product_not_in_region` instead (`standard?region=au`). |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.service.getSpotlight(request)`

- **OnSuccess**: <code>[Spotlight](src/models/spotlight.ts)</code>
- **OnError**: throws <code>[Service.GetSpotlightError](src/resources/service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.service.getSpotlight(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Spotlight, Service.GetSpotlightError&gt;</code>, with `result.value` of type <code>[Spotlight](src/models/spotlight.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[OddsrelayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getStatus(request?: Service.GetStatusRequest, options?: RequestOptions): ApiPromise&lt;Status2, Service.GetStatusError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Per product the region serves: `ok`, `slow` or `stale`, judged on each board's odds age (not servable or not held is `stale`). While boards warm every product reads `stale` in a 200. KEYLESS: the per-address shield only, a key header is ignored, no token is spent. `Cache-Control: public, max-age=10` on a 200; `Access-Control-Allow-Origin: *` on every reply, refusals and errors included. Plain JSON (never gzip).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.service.getStatus({ region: "uk" });
  // TODO: Handle 'response' of type Status2
} catch (err) {
  // TODO: Handle 'err' of type Service.GetStatusError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.service.getStatus({ region: "uk" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Status2
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>region?</code> | <code>string</code> | ONE lowercase region code (`/v2/regions` lists yours). Missing means `uk`: on a data route only when your key covers `uk`, else 400 `region_required` naming a code your key has; on discovery and keyless routes always. A comma list, the parameter sent twice or an uppercase code is 400 `bad_request`; an unknown code, or one with no live bookmaker here, is 404 `unknown_region`. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.service.getStatus(request)`

- **OnSuccess**: <code>[Status2](src/models/status2.ts)</code>
- **OnError**: throws <code>[Service.GetStatusError](src/resources/service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.service.getStatus(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Status2, Service.GetStatusError&gt;</code>, with `result.value` of type <code>[Status2](src/models/status2.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[OddsrelayError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

