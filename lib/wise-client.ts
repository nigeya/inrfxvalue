import type { ComparisonResult, ProviderQuote } from "./comparison";
import { providerHasAffiliateLink, WISE_ALIAS_TO_AFFILIATE } from "./comparison";

const WISE_GATEWAY = "https://wise.com/gateway/v4/comparisons";

type WiseComparisonParams = {
  sourceCurrency: string;
  sendAmount: number;
  sourceCountryCode?: string;
};

type WiseQuote = {
  rate?: number;
  fee?: number;
  markup?: number;
  receivedAmount?: number;
  isConsideredMidMarketRate?: boolean;
  dateCollected?: string;
  deliveryEstimation?: {
    duration?: { min?: string; max?: string } | null;
    providerGivesEstimate?: boolean;
  };
};

type WiseProvider = {
  alias?: string;
  id?: number;
  name: string;
  type?: string;
  quotes?: WiseQuote[];
};

type WiseGatewayResponse = {
  amount?: number;
  sourceCurrency?: string;
  targetCurrency?: string;
  providers?: WiseProvider[];
};

function parseIsoDurationToHours(iso?: string): number | null {
  if (!iso) return null;
  const match = iso.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+(?:\.\d+)?)S)?/);
  if (!match) return null;
  const hours = parseInt(match[1] ?? "0", 10);
  const minutes = parseInt(match[2] ?? "0", 10);
  const seconds = parseFloat(match[3] ?? "0");
  return hours + minutes / 60 + seconds / 3600;
}

function extractMidMarketRate(providers: WiseProvider[]): number {
  for (const provider of providers) {
    for (const quote of provider.quotes ?? []) {
      if (quote.isConsideredMidMarketRate && quote.rate) {
        return quote.rate;
      }
    }
  }

  const rates = providers
    .flatMap((p) => p.quotes ?? [])
    .map((q) => q.rate)
    .filter((r): r is number => typeof r === "number");

  return rates.length > 0 ? Math.max(...rates) : 0;
}

function getLatestCollectedAt(providers: WiseProvider[]): string {
  let latest = "";
  for (const provider of providers) {
    for (const quote of provider.quotes ?? []) {
      if (quote.dateCollected && quote.dateCollected > latest) {
        latest = quote.dateCollected;
      }
    }
  }
  return latest || new Date().toISOString();
}

function mapWiseProvider(provider: WiseProvider): ProviderQuote | null {
  const quote = provider.quotes?.[0];
  if (!quote?.rate || quote.receivedAmount == null) return null;

  const alias = provider.alias ?? provider.name.toLowerCase().replace(/\s+/g, "-");
  const delivery = quote.deliveryEstimation?.duration;

  return {
    id: alias,
    name: provider.name,
    rate: quote.rate,
    fee: quote.fee ?? 0,
    markup: quote.markup ?? 0,
    receivedAmount: quote.receivedAmount,
    deliveryMinHours: parseIsoDurationToHours(delivery?.min),
    deliveryMaxHours: parseIsoDurationToHours(delivery?.max),
    hasAffiliateLink: providerHasAffiliateLink(alias),
  };
}

export async function fetchWiseGatewayComparison(
  params: WiseComparisonParams
): Promise<ComparisonResult> {
  const url = new URL(WISE_GATEWAY);
  url.searchParams.set("sourceCurrency", params.sourceCurrency);
  url.searchParams.set("targetCurrency", "INR");
  url.searchParams.set("sendAmount", String(params.sendAmount));

  if (params.sourceCountryCode) {
    url.searchParams.set("providerCountry", params.sourceCountryCode);
  }

  const response = await fetch(url.toString(), {
    headers: {
      Accept: "application/json",
    },
    next: { revalidate: 900 },
  });

  if (!response.ok) {
    throw new Error(`Wise comparison API error: ${response.status}`);
  }

  const data = (await response.json()) as WiseGatewayResponse;
  const rawProviders = data.providers ?? [];

  const providers: ProviderQuote[] = rawProviders
    .map(mapWiseProvider)
    .filter((p): p is ProviderQuote => p !== null)
    .sort((a, b) => b.receivedAmount - a.receivedAmount);

  if (providers.length === 0) {
    throw new Error("No providers returned for this corridor");
  }

  providers[0].isBest = true;

  return {
    sourceCurrency: params.sourceCurrency,
    targetCurrency: "INR",
    sendAmount: params.sendAmount,
    midMarketRate: extractMidMarketRate(rawProviders),
    providers,
    updatedAt: getLatestCollectedAt(rawProviders),
  };
}

export function getAffiliateProviderIdFromAlias(alias: string): string | null {
  return WISE_ALIAS_TO_AFFILIATE[alias] ?? null;
}

export function buildWiseCompareUrl(
  sourceCurrency: string,
  sendAmount: number
): string {
  const url = new URL("https://wise.com/compare/");
  url.searchParams.set("sourceCurrency", sourceCurrency);
  url.searchParams.set("targetCurrency", "INR");
  url.searchParams.set("sendAmount", String(sendAmount));
  return url.toString();
}
