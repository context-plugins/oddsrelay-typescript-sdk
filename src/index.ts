export { OddsrelayClient } from "./client.js";
export type { ClientOptions } from "./client-options.js";

export type { SecretProvider } from "./core/auth/credentials.js";

export { AccountApi } from "./resources/account-api.js";
export { Discovery } from "./resources/discovery.js";
export { HistoricalApi } from "./resources/historical-api.js";
export { Odds } from "./resources/odds.js";
export { Service } from "./resources/service.js";

export { accountSchema, type Account } from "./models/account.js";
export { arbSchema, type Arb } from "./models/unions/arb.js";
export { asOfSchema, type AsOf } from "./models/unions/as-of.js";
export { atSchema, type At } from "./models/unions/at.js";
export { atBookmaker2Schema, type AtBookmaker2 } from "./models/unions/at-bookmaker2.js";
export { availableSchema, type Available } from "./models/unions/available.js";
export { backSchema, type Back } from "./models/back.js";
export { back1Schema, type Back1 } from "./models/back1.js";
export { backPriceSchema, type BackPrice } from "./models/unions/back-price.js";
export { Board, boardSchema } from "./models/board.js";
export { boardsSchema, type Boards } from "./models/boards.js";
export { bookmakerSchema, type Bookmaker } from "./models/bookmaker.js";
export { bookmaker1Schema, type Bookmaker1 } from "./models/bookmaker1.js";
export { bookmaker2Schema, type Bookmaker2 } from "./models/bookmaker2.js";
export { bookmaker3Schema, type Bookmaker3 } from "./models/bookmaker3.js";
export { changeRowSchema, type ChangeRow } from "./models/change-row.js";
export { closeAvailableSchema, type CloseAvailable } from "./models/unions/close-available.js";
export { closeBackPriceSchema, type CloseBackPrice } from "./models/unions/close-back-price.js";
export { closeLayPriceSchema, type CloseLayPrice } from "./models/unions/close-lay-price.js";
export { closePriceSchema, type ClosePrice } from "./models/unions/close-price.js";
export { closingEnvelopeSchema, type ClosingEnvelope } from "./models/closing-envelope.js";
export { closingEventSchema, type ClosingEvent } from "./models/closing-event.js";
export { closingOutcomeSchema, type ClosingOutcome } from "./models/closing-outcome.js";
export { Code, codeSchema } from "./models/code.js";
export { Code1, code1Schema } from "./models/code1.js";
export { Code2, code2Schema } from "./models/code2.js";
export { Code3, code3Schema } from "./models/code3.js";
export { Code31, code31Schema } from "./models/code31.js";
export { Code4, code4Schema } from "./models/code4.js";
export { Code5, code5Schema } from "./models/code5.js";
export { Code6, code6Schema } from "./models/code6.js";
export { Code7, code7Schema } from "./models/code7.js";
export { Code71, code71Schema } from "./models/code71.js";
export { commenceTimeSchema, type CommenceTime } from "./models/unions/commence-time.js";
export {
  commenceTimeEventStateSchema,
  type CommenceTimeEventState,
} from "./models/unions/commence-time-event-state.js";
export { commenceTimeEvent2Schema, type CommenceTimeEvent2 } from "./models/unions/commence-time-event2.js";
export { ContentEncoding, contentEncodingSchema } from "./models/content-encoding.js";
export {
  ContentEncodingVariantXrredq,
  contentEncodingVariantXrredqSchema,
} from "./models/content-encoding-variant-xrredq.js";
export { coverageKeyedSchema, type CoverageKeyed } from "./models/coverage-keyed.js";
export { CoverageModel, coverageModelSchema } from "./models/coverage-model.js";
export { CoverageModel1, coverageModel1Schema } from "./models/coverage-model1.js";
export { coverageSummarySchema, type CoverageSummary } from "./models/coverage-summary.js";
export { errorSchema, type Error } from "./models/error.js";
export { error1Schema, type Error1 } from "./models/error1.js";
export { error10Schema, type Error10 } from "./models/error10.js";
export { error12Schema, type Error12 } from "./models/error12.js";
export { error13Schema, type Error13 } from "./models/error13.js";
export { error2Schema, type Error2 } from "./models/error2.js";
export { error21Schema, type Error21 } from "./models/error21.js";
export { error3Schema, type Error3 } from "./models/error3.js";
export { error31Schema, type Error31 } from "./models/error31.js";
export { error4Schema, type Error4 } from "./models/error4.js";
export { error400Schema, type Error400 } from "./models/error400.js";
export { error4002Schema, type Error4002 } from "./models/error4002.js";
export { error4002ErrorSchema, type Error4002Error } from "./models/error4002-error.js";
export { error400ErrorSchema, type Error400Error } from "./models/error400-error.js";
export { error401Schema, type Error401 } from "./models/error401.js";
export { error401ErrorSchema, type Error401Error } from "./models/error401-error.js";
export { error403Schema, type Error403 } from "./models/error403.js";
export { error4032Schema, type Error4032 } from "./models/error4032.js";
export { error4032ErrorSchema, type Error4032Error } from "./models/error4032-error.js";
export { error403ErrorSchema, type Error403Error } from "./models/error403-error.js";
export { error4042Schema, type Error4042 } from "./models/error4042.js";
export { error410Schema, type Error410 } from "./models/error410.js";
export { error429Schema, type Error429 } from "./models/error429.js";
export { error4292Schema, type Error4292 } from "./models/error4292.js";
export { error4292ErrorSchema, type Error4292Error } from "./models/error4292-error.js";
export { error429ErrorSchema, type Error429Error } from "./models/error429-error.js";
export { error44Schema, type Error44 } from "./models/error44.js";
export { error5Schema, type Error5 } from "./models/error5.js";
export { error500Schema, type Error500 } from "./models/error500.js";
export { error500ErrorSchema, type Error500Error } from "./models/error500-error.js";
export { error503Schema, type Error503 } from "./models/error503.js";
export { error503ErrorSchema, type Error503Error } from "./models/error503-error.js";
export { error6Schema, type Error6 } from "./models/error6.js";
export { error7Schema, type Error7 } from "./models/error7.js";
export { error71Schema, type Error71 } from "./models/error71.js";
export { error72Schema, type Error72 } from "./models/error72.js";
export { error8Schema, type Error8 } from "./models/error8.js";
export { error9Schema, type Error9 } from "./models/error9.js";
export { errorBodySchema, type ErrorBody } from "./models/error-body.js";
export { errorBody2Schema, type ErrorBody2 } from "./models/error-body2.js";
export { eventSchema, type Event } from "./models/event.js";
export { event1Schema, type Event1 } from "./models/event1.js";
export { eventChangeSchema, type EventChange } from "./models/event-change.js";
export { eventChangesMetaSchema, type EventChangesMeta } from "./models/event-changes-meta.js";
export { eventStateSchema, type EventState } from "./models/event-state.js";
export { eventState2Schema, type EventState2 } from "./models/event-state2.js";
export { eventStateMetaSchema, type EventStateMeta } from "./models/event-state-meta.js";
export { event2Schema, type Event2 } from "./models/event2.js";
export { eventEventChangeSchema, type EventEventChange } from "./models/event-event-change.js";
export { exchangeSchema, type Exchange } from "./models/exchange.js";
export { feeModelSchema, type FeeModel } from "./models/fee-model.js";
export { feeModel1Schema, type FeeModel1 } from "./models/fee-model1.js";
export { feeModel2Schema, type FeeModel2 } from "./models/fee-model2.js";
export { feeModel3Schema, type FeeModel3 } from "./models/unions/fee-model3.js";
export { FeedType, feedTypeSchema } from "./models/feed-type.js";
export { FeedType1, feedType1Schema } from "./models/feed-type1.js";
export { filesEnvelopeSchema, type FilesEnvelope } from "./models/files-envelope.js";
export { firstSeenSchema, type FirstSeen } from "./models/unions/first-seen.js";
export { floodCapSchema, type FloodCap } from "./models/flood-cap.js";
export { floodCap1Schema, type FloodCap1 } from "./models/flood-cap1.js";
export { fromCommenceTimeSchema, type FromCommenceTime } from "./models/unions/from-commence-time.js";
export { gapSchema, type Gap } from "./models/gap.js";
export { healthSchema, type Health } from "./models/health.js";
export { highSchema, type High } from "./models/unions/high.js";
export { historicalSchema, type Historical } from "./models/historical.js";
export {
  historicalEventEnvelopeSchema,
  type HistoricalEventEnvelope,
} from "./models/historical-event-envelope.js";
export { historicalFileSchema, type HistoricalFile } from "./models/historical-file.js";
export { historicalPricesSchema, type HistoricalPrices } from "./models/historical-prices.js";
export { historicalRawEnvelopeSchema, type HistoricalRawEnvelope } from "./models/historical-raw-envelope.js";
export { historicalRawMetaSchema, type HistoricalRawMeta } from "./models/historical-raw-meta.js";
export { keySchema, type Key } from "./models/key.js";
export { Kind, kindSchema } from "./models/kind.js";
export { lastUpdateSchema, type LastUpdate } from "./models/unions/last-update.js";
export { lastUpdateMarketSchema, type LastUpdateMarket } from "./models/unions/last-update-market.js";
export { lastUpdateMarket2Schema, type LastUpdateMarket2 } from "./models/unions/last-update-market2.js";
export { laySchema, type Lay } from "./models/lay.js";
export { lay1Schema, type Lay1 } from "./models/lay1.js";
export { lay2Schema, type Lay2 } from "./models/lay2.js";
export { layPriceSchema, type LayPrice } from "./models/unions/lay-price.js";
export { layMatchedOutcomeSchema, type LayMatchedOutcome } from "./models/unions/lay-matched-outcome.js";
export { legSchema, type Leg } from "./models/leg.js";
export { limitSchema, type Limit } from "./models/unions/limit.js";
export { lowSchema, type Low } from "./models/unions/low.js";
export { marketSchema, type Market } from "./models/market.js";
export { market1Schema, type Market1 } from "./models/market1.js";
export { market11Schema, type Market11 } from "./models/market11.js";
export { market2Schema, type Market2 } from "./models/market2.js";
export { market3Schema, type Market3 } from "./models/market3.js";
export { Market4, market4Schema } from "./models/market4.js";
export { matchedEnvelopeSchema, type MatchedEnvelope } from "./models/matched-envelope.js";
export { matchedEventSchema, type MatchedEvent } from "./models/matched-event.js";
export { matchedEvent2Schema, type MatchedEvent2 } from "./models/matched-event2.js";
export { matchedMetaSchema, type MatchedMeta } from "./models/matched-meta.js";
export { matchedOutcomeSchema, type MatchedOutcome } from "./models/matched-outcome.js";
export { metaSchema, type Meta } from "./models/meta.js";
export { meta1Schema, type Meta1 } from "./models/meta1.js";
export { meta11Schema, type Meta11 } from "./models/meta11.js";
export { meta2Schema, type Meta2 } from "./models/meta2.js";
export {
  metaHistoricalRawEnvelopeSchema,
  type MetaHistoricalRawEnvelope,
} from "./models/meta-historical-raw-envelope.js";
export { OddsFormat, oddsFormatSchema } from "./models/odds-format.js";
export {
  OddsFormatVariantAcddzc,
  oddsFormatVariantAcddzcSchema,
} from "./models/odds-format-variant-acddzc.js";
export { openAvailableSchema, type OpenAvailable } from "./models/unions/open-available.js";
export { openBackPriceSchema, type OpenBackPrice } from "./models/unions/open-back-price.js";
export { openLayPriceSchema, type OpenLayPrice } from "./models/unions/open-lay-price.js";
export { openPriceSchema, type OpenPrice } from "./models/unions/open-price.js";
export { pageMetaSchema, type PageMeta } from "./models/page-meta.js";
export { placeSchema, type Place } from "./models/place.js";
export { priceSchema, type Price } from "./models/unions/price.js";
export { priceRegionSchema, type PriceRegion } from "./models/price-region.js";
export { priceTableSchema, type PriceTable } from "./models/price-table.js";
export { priceTable2Schema, type PriceTable2 } from "./models/price-table2.js";
export { processedAtSchema, type ProcessedAt } from "./models/unions/processed-at.js";
export {
  processedAtMatchedMetaSchema,
  type ProcessedAtMatchedMeta,
} from "./models/unions/processed-at-matched-meta.js";
export { productSchema, type Product } from "./models/product.js";
export { productsSchema, type Products } from "./models/products.js";
export { Products1, products1Schema } from "./models/products1.js";
export { quoteSchema, type Quote } from "./models/quote.js";
export { rawEnvelopeSchema, type RawEnvelope } from "./models/raw-envelope.js";
export { rawEventSchema, type RawEvent } from "./models/raw-event.js";
export { rawEvent1Schema, type RawEvent1 } from "./models/raw-event1.js";
export { rawEvent2Schema, type RawEvent2 } from "./models/raw-event2.js";
export { rawMetaSchema, type RawMeta } from "./models/raw-meta.js";
export { rawMeta2Schema, type RawMeta2 } from "./models/raw-meta2.js";
export { rawOutcomeSchema, type RawOutcome } from "./models/raw-outcome.js";
export { rawOutcome1Schema, type RawOutcome1 } from "./models/raw-outcome1.js";
export { Reason, reasonSchema } from "./models/reason.js";
export { Reason2, reason2Schema } from "./models/reason2.js";
export { recentSchema, type Recent } from "./models/recent.js";
export { regionsSchema, type Regions } from "./models/regions.js";
export { regions1Schema, type Regions1 } from "./models/regions1.js";
export { regions3Schema, type Regions3 } from "./models/regions3.js";
export { regions2Schema, type Regions2 } from "./models/regions2.js";
export { remainingSchema, type Remaining } from "./models/unions/remaining.js";
export { remainingQuoteSchema, type RemainingQuote } from "./models/unions/remaining-quote.js";
export { removedSchema, type Removed } from "./models/removed.js";
export { removedSinceSchema, type RemovedSince } from "./models/unions/removed-since.js";
export { removedRawMeta2Schema, type RemovedRawMeta2 } from "./models/removed-raw-meta2.js";
export { Side, sideSchema } from "./models/side.js";
export { sportSchema, type Sport } from "./models/sport.js";
export { sport2Schema, type Sport2 } from "./models/sport2.js";
export { sportsSchema, type Sports } from "./models/sports.js";
export { spotlightSchema, type Spotlight } from "./models/spotlight.js";
export { spotlightArbSchema, type SpotlightArb } from "./models/spotlight-arb.js";
export { spotlightPairSchema, type SpotlightPair } from "./models/spotlight-pair.js";
export { State, stateSchema } from "./models/state.js";
export { stateSinceSchema, type StateSince } from "./models/unions/state-since.js";
export { Status, statusSchema } from "./models/status.js";
export { Status1, status1Schema } from "./models/status1.js";
export { status2Schema, type Status2 } from "./models/status2.js";
export { Status21, status21Schema } from "./models/status21.js";
export { Status3, status3Schema } from "./models/status3.js";
export { Tier, tierSchema } from "./models/tier.js";
export { TierGetHistoricalFile, tierGetHistoricalFileSchema } from "./models/tier-get-historical-file.js";
export {
  TierListHistoricalFiles,
  tierListHistoricalFilesSchema,
} from "./models/tier-list-historical-files.js";
export { tokensSchema, type Tokens } from "./models/tokens.js";
export { tokensVariantIjdflbSchema, type TokensVariantIjdflb } from "./models/tokens-variant-ijdflb.js";
export { Type, typeSchema } from "./models/type.js";
export { usageSchema, type Usage } from "./models/usage.js";
export { usage2Schema, type Usage2 } from "./models/usage2.js";
export {
  v2BookmakersResponseListBookmakersSchema,
  type V2BookmakersResponseListBookmakers,
} from "./models/unions/v2-bookmakers-response-list-bookmakers.js";
export { v2Coverage500ErrorSchema, type V2Coverage500Error } from "./models/v2-coverage500-error.js";
export { v2CoverageResponseSchema, type V2CoverageResponse } from "./models/unions/v2-coverage-response.js";
export { v2Events404ErrorSchema, type V2Events404Error } from "./models/v2-events404-error.js";
export {
  v2Events404ErrorListEventsSchema,
  type V2Events404ErrorListEvents,
} from "./models/v2-events404-error-list-events.js";
export {
  v2EventsChanges410ErrorSchema,
  type V2EventsChanges410Error,
} from "./models/v2-events-changes410-error.js";
export {
  v2EventsResponseListEventsSchema,
  type V2EventsResponseListEvents,
} from "./models/unions/v2-events-response-list-events.js";
export { v2Health500ErrorSchema, type V2Health500Error } from "./models/v2-health500-error.js";
export {
  v2HistoricalClosing404ErrorSchema,
  type V2HistoricalClosing404Error,
} from "./models/v2-historical-closing404-error.js";
export {
  v2HistoricalClosing404ErrorGetHistoricalClosingSchema,
  type V2HistoricalClosing404ErrorGetHistoricalClosing,
} from "./models/v2-historical-closing404-error-get-historical-closing.js";
export {
  v2HistoricalClosingResponseSchema,
  type V2HistoricalClosingResponse,
} from "./models/unions/v2-historical-closing-response.js";
export {
  v2HistoricalEventsOdds404ErrorSchema,
  type V2HistoricalEventsOdds404Error,
} from "./models/v2-historical-events-odds404-error.js";
export {
  v2HistoricalEventsOdds404ErrorGetHistoricalEventOddsSchema,
  type V2HistoricalEventsOdds404ErrorGetHistoricalEventOdds,
} from "./models/v2-historical-events-odds404-error-get-historical-event-odds.js";
export {
  v2HistoricalEventsOddsResponseSchema,
  type V2HistoricalEventsOddsResponse,
} from "./models/unions/v2-historical-events-odds-response.js";
export {
  v2HistoricalFiles404ErrorSchema,
  type V2HistoricalFiles404Error,
} from "./models/v2-historical-files404-error.js";
export {
  v2HistoricalFiles404ErrorListHistoricalFilesSchema,
  type V2HistoricalFiles404ErrorListHistoricalFiles,
} from "./models/v2-historical-files404-error-list-historical-files.js";
export {
  v2HistoricalFilesFile404ErrorSchema,
  type V2HistoricalFilesFile404Error,
} from "./models/v2-historical-files-file404-error.js";
export {
  v2HistoricalFilesFile404ErrorGetHistoricalFileSchema,
  type V2HistoricalFilesFile404ErrorGetHistoricalFile,
} from "./models/v2-historical-files-file404-error-get-historical-file.js";
export {
  v2HistoricalFilesFileResponseSchema,
  type V2HistoricalFilesFileResponse,
} from "./models/v2-historical-files-file-response.js";
export {
  v2HistoricalOddsRaw404ErrorSchema,
  type V2HistoricalOddsRaw404Error,
} from "./models/v2-historical-odds-raw404-error.js";
export {
  v2HistoricalOddsRaw404ErrorGetHistoricalRawSchema,
  type V2HistoricalOddsRaw404ErrorGetHistoricalRaw,
} from "./models/v2-historical-odds-raw404-error-get-historical-raw.js";
export {
  v2HistoricalOddsRawResponseSchema,
  type V2HistoricalOddsRawResponse,
} from "./models/unions/v2-historical-odds-raw-response.js";
export { v2Odds404ErrorSchema, type V2Odds404Error } from "./models/v2-odds404-error.js";
export {
  v2Odds404ErrorGetMatchedBoardSchema,
  type V2Odds404ErrorGetMatchedBoard,
} from "./models/v2-odds404-error-get-matched-board.js";
export { v2OddsEvent404ErrorSchema, type V2OddsEvent404Error } from "./models/v2-odds-event404-error.js";
export {
  v2OddsEvent404ErrorGetRawEventSchema,
  type V2OddsEvent404ErrorGetRawEvent,
} from "./models/v2-odds-event404-error-get-raw-event.js";
export {
  v2OddsEventResponseSchema,
  type V2OddsEventResponse,
} from "./models/unions/v2-odds-event-response.js";
export { v2OddsRaw404ErrorSchema, type V2OddsRaw404Error } from "./models/v2-odds-raw404-error.js";
export {
  v2OddsRaw404ErrorGetRawBoardSchema,
  type V2OddsRaw404ErrorGetRawBoard,
} from "./models/v2-odds-raw404-error-get-raw-board.js";
export { v2OddsRawResponseSchema, type V2OddsRawResponse } from "./models/unions/v2-odds-raw-response.js";
export { v2OddsResponseSchema, type V2OddsResponse } from "./models/unions/v2-odds-response.js";
export {
  v2OpenapiJson500ErrorSchema,
  type V2OpenapiJson500Error,
} from "./models/v2-openapi-json500-error.js";
export { v2Pricing500ErrorSchema, type V2Pricing500Error } from "./models/v2-pricing500-error.js";
export { v2PricingResponseSchema, type V2PricingResponse } from "./models/v2-pricing-response.js";
export { v2Sports404ErrorSchema, type V2Sports404Error } from "./models/v2-sports404-error.js";
export {
  v2Sports404ErrorListSportsSchema,
  type V2Sports404ErrorListSports,
} from "./models/v2-sports404-error-list-sports.js";
export {
  v2SportsResponseListSportsSchema,
  type V2SportsResponseListSports,
} from "./models/unions/v2-sports-response-list-sports.js";
export { v2Spotlight400ErrorSchema, type V2Spotlight400Error } from "./models/v2-spotlight400-error.js";
export {
  v2Spotlight400ErrorGetSpotlightSchema,
  type V2Spotlight400ErrorGetSpotlight,
} from "./models/v2-spotlight400-error-get-spotlight.js";
export { v2Spotlight404ErrorSchema, type V2Spotlight404Error } from "./models/v2-spotlight404-error.js";
export { v2Spotlight500ErrorSchema, type V2Spotlight500Error } from "./models/v2-spotlight500-error.js";
export { v2Status500ErrorSchema, type V2Status500Error } from "./models/v2-status500-error.js";
export { v2Usage500ErrorSchema, type V2Usage500Error } from "./models/v2-usage500-error.js";
export { v2BookmakersResponseSchema, type V2BookmakersResponse } from "./models/v2-bookmakers-response.js";
export {
  v2EventsChangesResponseSchema,
  type V2EventsChangesResponse,
} from "./models/v2-events-changes-response.js";
export { v2EventsResponseSchema, type V2EventsResponse } from "./models/v2-events-response.js";
export {
  v2EventsStateResponseSchema,
  type V2EventsStateResponse,
} from "./models/v2-events-state-response.js";
export { v2SportsResponseSchema, type V2SportsResponse } from "./models/v2-sports-response.js";
export { venueSchema, type Venue } from "./models/venue.js";
export { venue2Schema, type Venue2 } from "./models/venue2.js";
export { winSchema, type Win } from "./models/win.js";
export { BookmakersOnly, bookmakersOnlySchema } from "./models/bookmakers-only.js";
export {
  BookmakersOnlyVariantByvjxx,
  bookmakersOnlyVariantByvjxxSchema,
} from "./models/bookmakers-only-variant-byvjxx.js";
export {
  BookmakersOnlyVariantQidgfg,
  bookmakersOnlyVariantQidgfgSchema,
} from "./models/bookmakers-only-variant-qidgfg.js";
export {
  BookmakersOnlyVariantVgaztr,
  bookmakersOnlyVariantVgaztrSchema,
} from "./models/bookmakers-only-variant-vgaztr.js";
export {
  BookmakersOnlyGetRawBoard,
  bookmakersOnlyGetRawBoardSchema,
} from "./models/bookmakers-only-get-raw-board.js";
export { DateFormat, dateFormatSchema } from "./models/date-format.js";
export {
  DateFormatVariantKwnvlu,
  dateFormatVariantKwnvluSchema,
} from "./models/date-format-variant-kwnvlu.js";
export {
  DateFormatVariantYtqjes,
  dateFormatVariantYtqjesSchema,
} from "./models/date-format-variant-ytqjes.js";
export {
  DateFormatGetHistoricalRaw,
  dateFormatGetHistoricalRawSchema,
} from "./models/date-format-get-historical-raw.js";
export { ExchangesOnly, exchangesOnlySchema } from "./models/exchanges-only.js";
export {
  ExchangesOnlyVariantOmqhuy,
  exchangesOnlyVariantOmqhuySchema,
} from "./models/exchanges-only-variant-omqhuy.js";
export { Format, formatSchema } from "./models/format.js";
export { FormatVariantXdiqbb, formatVariantXdiqbbSchema } from "./models/format-variant-xdiqbb.js";
export { IncludeLiquidity, includeLiquiditySchema } from "./models/include-liquidity.js";
export {
  IncludeLiquidityGetHistoricalRaw,
  includeLiquidityGetHistoricalRawSchema,
} from "./models/include-liquidity-get-historical-raw.js";
export { Region, regionSchema } from "./models/region.js";
export { RegionVariantVqsiro, regionVariantVqsiroSchema } from "./models/region-variant-vqsiro.js";
export { Type2, type2Schema } from "./models/type2.js";
export { Type2GetMatchedBoard, type2GetMatchedBoardSchema } from "./models/type2-get-matched-board.js";

export {
  CoreError as OddsrelayError,
  ResponseError,
  DecodeError,
  EncodeError,
  ConnectionError,
  TimeoutError,
  AuthError,
  PaginationError,
  ConfigurationError,
} from "./core/errors.js";
export { ApiError } from "./core/api-error.js";
export { SchemaError } from "./core/validation/schema-error.js";
export {
  defaultLoggingOptions,
  type LoggingOptions,
  type RequestLoggingOptions,
  type Logger,
  type LogDetails,
  type HttpRequestDetails,
  type RequestHeadersDetails,
  type RequestBodyDetails,
  type HttpResponseDetails,
  type ResponseHeadersDetails,
  type HttpRetryingDetails,
  type HttpFailedDetails,
  type LogLevel,
} from "./core/logging.js";
export type { ApiPromise, ApiResult } from "./core/api-promise.js";
export type { Pageable, PageableApiResult } from "./core/pagination/pageable.js";
export type { HttpMethod, RequestOptions } from "./core/api-request.js";
export type { RetryOptions, RequestRetryOptions, RetryAttempt, RetryReason } from "./core/retry.js";
export type { HookOptions, BeforeRequestHook, AfterResponseHook, HookContext } from "./core/hooks.js";
export type { BinaryContent, BinaryData, BinaryErrorContent, FileData, FileInput } from "./core/binary.js";
export type { ErrorKind } from "./core/errors.js";
export type { Declared, Undeclared } from "./core/api-error.js";
export type { Schema, EnumSchema, Encoded, ValidationResult, JsonValue } from "./core/validation/schema.js";
