import type { ComparisonResult, ProviderQuote } from "./comparison";
import { buildMockComparison } from "./comparison";
import type { ProviderId } from "./affiliate-links";

type WiseComparisonParams = {
  sourceCurrency: string;
  sendAmount: number;
  sourceCountryCode?: string;
};

type WiseProvider = {
  id?: string;
  name: string;
  quotes?: Array<{
    rate?: number;
    fee?: number;
    markup?: number;
    receivedAmount?: number;
    deliveryEstimation?: {
      duration?: { min?: string; max?: string };
    };
  }>;
};

const WISE_PROVIDER_MAP: Record<string, ProviderId> = {
  wise: "wise",
  transferwise: "wise",
  remitly: "remitly",
  worldremit: "worldremit",
  instarem: "instarem",
  xe: "xe",
  "western-union": "western-union",
};

function parseDurationHours(iso?: string): number | null {
  if (!iso) return null;
  const match = iso.match(/PT(?:(\d+)H)?(?:(\d+)M)?/);
  if (!match) return null;
  const hours = parseInt(match[1] ?? "0", 10);
  const minutes = parseInt(match[2] ?? "0", 10);
  return hours + minutes / 60;
}

function mapWiseProvider(provider: WiseProvider): ProviderQuote | null {
  const quote = provider.quotes?.[0];
  if (!quote?.rate || quote.receivedAmount == null) return null;

  const slug = (provider.id ?? provider.name).toLowerCase().replace(/\s+/g, "-");
  const id = WISE_PROVIDER_MAP[slug] ?? "wise";

  const delivery = quote.deliveryEstimation?.duration;

  return {
    id,
    name: provider.name,
    rate: quote.rate,
    fee: quote.fee ?? 0,
    markup: quote.markup ?? 0,
    receivedAmount: quote.receivedAmount,
    deliveryMinHours: parseDurationHours(delivery?.min),
    deliveryMaxHours: parseDurationHours(delivery?.max),
  };
}

export async function fetchWiseComparison(
  params: WiseComparisonParams
): Promise<ComparisonResult> {
  const baseUrl = process.env.WISE_API_BASE_URL ?? "https://api.transferwise.com";
  const token = process.env.WISE_API_TOKEN;

  if (!token) {
    return buildMockComparison(params.sourceCurrency, params.sendAmount);
  }

  const url = new URL(`${baseUrl}/v4/comparisons`);
  url.searchParams.set("sourceCurrency", params.sourceCurrency);
  url.searchParams.set("targetCurrency", "INR");
  url.searchParams.set("sendAmount", String(params.sendAmount));
  if (params.sourceCountryCode) {
    url.searchParams.set("providerCountry", params.sourceCountryCode);
  }

  const response = await fetch(url.toString(), {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    next: { revalidate: 900 },
  });

  if (!response.ok) {
    throw new Error(`Wise API error: ${response.status}`);
  }

  const data = await response.json();
  const providers: ProviderQuote[] = (data.providers ?? [])
    .map(mapWiseProvider)
    .filter((p: ProviderQuote | null): p is ProviderQuote => p !== null)
    .sort((a: ProviderQuote, b: ProviderQuote) => b.receivedAmount - a.receivedAmount);

  if (providers.length > 0) {
    providers[0].isBest = true;
  }

  return {
    sourceCurrency: params.sourceCurrency,
    targetCurrency: "INR",
    sendAmount: params.sendAmount,
    midMarketRate: data.midMarketRate ?? 0,
    providers,
    updatedAt: new Date().toISOString(),
    isMock: false,
  };
}
