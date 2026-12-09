# Oddsrelay

[![Built with APIMatic][apimatic-badge]][apimatic-url] [![License: MIT][license-badge]][license-url]

The Oddsrelay SDK for TypeScript provides typed access to the Oddsrelay REST APIs from Node.js and the browser.

> [!TIP]
> **Looking for a specific signature, request field, model, enum or error type?** This SDK ships a generated, machine-readable **[SDK map](sdk-map.md)** — a lookup index of the whole TypeScript surface. Consult it **before** grepping or scanning the source tree; it answers most contract questions directly and, where a source file is genuinely needed, names the exact one to open. Details under [SDK map](#sdk-map).

Operations tagged Account across 2 of this provider's published API definitions: oddsrelay-openapi.json, oddsrelay-openapi.json. Each path carries the servers of the definition it was published in., Operations tagged Discovery across 2 of this provider's published API definitions: oddsrelay-openapi.json, oddsrelay-openapi.json. Each path carries the servers of the definition it was published in., The OddsRelay odds API: matched boards, the raw board, discovery, coverage and status, as served at `https://api.oddsrelay.io`. Every route is `GET`; a trailing slash is ignored; an unknown path is 404 `not_found`; any other method is 405 `method_not_allowed` (a `HEAD`'s 405 has no body). A request that carries a body (none is read) is answered with `Connection: close`, and its connection ends. ## Keys
Send the key as `Authorization: Bearer ` or `x-api-key: `, never in the query string. Server keys start `or_live_`; browser and dashboard keys start `or_pub_`, answer only calls from their own website's `Origin` (else 403 `origin_not_allowed`), and get `Access-Control-Allow-Origin` echoing that exact origin (never `*`). A browser's CORS preflight (`OPTIONS` with an `Origin`) is answered 204. Keyless routes: `/healthz`, `/v2/status`, `/v2/spotlight`, `/v2/coverage` without a key header, `/v2/openapi.json`. ## Order of checks
The per-address shield (429 `too_many_from_address`), the key (401), the account's flood cap (429 `too_many_requests`), a suspended account (403 `account_suspended`; `/v2/usage` still answers), a browser key's website (403), then the route's own checks, each described on its operation. Every refusal is free. ## Tokens
One token pool per account, reset monthly; a trial's pool is one-off, so its reset is the trial's end when that comes first. A call's price comes from the request (the product and its filters), never from the reply's size, with one exception: a historical odds file costs `regions..historical.file_per_mb` for every started 1,000,000 bytes of its size. `/v2/pricing` publishes the table, `quote=true` prices any data request for free, and discovery, `/v2/usage`, `/v2/pricing`, 304s, replies with no events and every refusal are free. A price above the balance is 402 `insufficient_tokens`. Every reply to a valid key carries `X-Tokens-Cost`, plus `X-Tokens-Used`, `-Remaining`, `-Limit` and `-Reset` whenever the balance is known (`unlimited` on an unlimited account). ## Flood cap
One cap per account, per 10 seconds and per minute (dashboard keys have their own), plus a cap on requests in flight; `GET /v2/usage` `flood_cap` gives your account's numbers. Every reply to a valid key after authentication carries `X-RateLimit-Limit`, `-Remaining` and `-Reset` for the window with fewer left; over it is 429 `too_many_requests` with `Retry-After`. Poll as often as your cap allows: the per-address caps sit well above an account's, so they refuse floods, never a client inside its own cap. The per-address shield answers 429 `too_many_from_address`; the front door's own per-address cap answers 429 with `Retry-After` and an EMPTY body with no `code`, as does its 502. ## Errors
Every JSON error is `{"error": {"code", "message", "request_id"}}`, plus `type` on a scope 403, `valid` on the four unknown-value 400s and on the four `*_not_in_plan` 403s (`bookmaker_not_in_plan`, `sport_not_in_plan`, `market_not_in_plan`, `exchange_not_in_plan`: outside your plan's bookmakers or your account's scope; `GET /v2/usage` shows the scope), `products` on an `unknown_market` that another product carries (the products that carry it), the balance fields on 402 and `reason`/`dashboard_url` on `account_suspended`. Branch on `code`. `request_id` equals the reply's `X-OddsRelay-Request-Id` (a 405 carries it in the body only). ## Account scope
An account can carry a scope: per product, the sports, markets, bookmakers and exchanges it may read (raw's one `bookmakers` list names venues of both kinds). A product outside it is 403 `not_in_key_scope` for every key on the account; a value a call names outside it is 403 `sport_not_in_plan`, `market_not_in_plan`, `bookmaker_not_in_plan` or `exchange_not_in_plan` with `valid` (the scope's list for that product), `quote=true` included; a filter the call leaves out is trimmed to the scope, before the price., Operations tagged Odds across 2 of this provider's published API definitions: oddsrelay-openapi.json, oddsrelay-openapi.json. Each path carries the servers of the definition it was published in., Operations tagged Service across 2 of this provider's published API definitions: oddsrelay-openapi.json, oddsrelay-openapi.json. Each path carries the servers of the definition it was published in.

---

## Installation

The SDK compiles to `dist/` before it can be referenced — run its `build` script once in the SDK folder, then add it to your project by path:

```bash
npm install <path-to-sdk>
```

---

## Quick Start

Create one client and reuse it. Configure its behaviour through [ClientOptions](src/client-options.ts).

```ts
import { OddsrelayClient } from "oddsrelay";

const client = new OddsrelayClient({
  bearerAuth: "YOUR_BEARER_TOKEN",
  apiKeyHeader: "YOUR_API_KEY",
});
```

Nothing in `ClientOptions` is required — `new OddsrelayClient()` compiles — and each option left out falls back to its default. This API declares one environment, so there is no environment to select and no host to state at the construction site.

### From CommonJS

The package ships both dialects from a single entry, so `require` works with full types. In a TypeScript CommonJS file use the `import ... = require(...)` form — a plain destructuring `require` runs fine but gives you `any`.

```ts
import sdk = require("oddsrelay");

const client = new sdk.OddsrelayClient({
  bearerAuth: "YOUR_BEARER_TOKEN",
  apiKeyHeader: "YOUR_API_KEY",
});
```

---

## Usage

For code examples and error responses, see [API Reference](api-reference.md).

---

## SDK map

This SDK ships a generated **SDK map** — [`sdk-map.md`](sdk-map.md) plus the pages under [`map/operations/`](map/operations/account-api.md) — a deterministic, lookup-oriented table of contents of the TypeScript surface, generated alongside the SDK.

**Read it before scanning the source.** Whether you are an AI coding assistant or searching by hand, the map answers "what is the exact …" by lookup for every call-level contract, and for anything it does not carry it names the one file that does:

- **[`sdk-map.md`](sdk-map.md)** — the index: client construction, the one error family, the non-throwing `.asApiResult()` form, servers, environments and auth, the model locator, the runtime facts, and the SDK-wide defaults every operation relies on.
- **[`map/operations/`](map/operations/account-api.md)** — one page per resource: the exact signature and return type, the verb and route, the request body and its media type, a **Fields** table giving every request field its channel, and a **Type sources** table naming the file and schema value of every type the operation mentions.

Model shapes — object properties with their wire names, enum member names and wire values, union variants — are **not** duplicated in the map, and not in the API reference either. Both name the type and the file to read; take the pair from the operation's **Type sources** table and read the declaring file. That file is the single source of truth and cannot go stale against the code.

**Each operation block states only what is specific to it.** The SDK-wide defaults are stated once in [`sdk-map.md`](sdk-map.md) — the call shape, the base `ApiError`, the default server group — and a block departs from one only by saying so, so a block silent on a point is telling you the default applies. Take it and move on rather than opening the source to confirm.

### Which one to reach for

The map and the [API reference](api-reference.md) answer different questions, and both are generated from this SDK so they stay in lockstep with the code.

| Use | For |
| --- | --- |
| **[`sdk-map.md`](sdk-map.md) + [`map/operations/`](map/operations/account-api.md)** | Traversing the SDK and working out its surface — locating the operation you need (this SDK exposes **22 operations**), its exact signature, which credential it sends, which channel every request field travels on, which error type it rejects with and how to read it, and the file behind any type. This is the index to consume the SDK from, and the one to reach for first. |
| **[`api-reference.md`](api-reference.md)** | Usage guidance for a single operation once you know which one you want — a code sample for each of the two call forms (awaiting it, and the non-throwing `.asApiResult()`), per-parameter descriptions, and the success and error types it resolves or rejects with. |

---

## License

This SDK is distributed under the [MIT License](LICENSE).

---

## Support

Refer to the [API reference](api-reference.md) for detailed information on available operations with code samples.

---

[license-url]: LICENSE
[license-badge]: https://img.shields.io/badge/License-MIT-blue.svg
[apimatic-url]: https://www.apimatic.io
[apimatic-badge]: https://www.apimatic.io/hubfs/Built-with-APIMatic-badge.svg
