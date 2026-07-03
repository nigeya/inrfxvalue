import type { ProviderId } from "./affiliate-links";

export type ProviderQuote = {
  id: string;
  name: string;
  rate: number;
  fee: number;
  markup: number;
  receivedAmount: number;
  deliveryMinHours: number | null;
  deliveryMaxHours: number | null;
  isBest?: boolean;
  hasAffiliateLink: boolean;
};

export type ComparisonResult = {
  sourceCurrency: string;
  targetCurrency: string;
  sendAmount: number;
  midMarketRate: number;
  providers: ProviderQuote[];
  updatedAt: string;
};

export async function fetchComparison(
  sourceCurrency: string,
  sendAmount: number,
  sourceCountryCode?: string
): Promise<ComparisonResult> {
  const { fetchWiseGatewayComparison } = await import("./wise-client");
  return fetchWiseGatewayComparison({
    sourceCurrency,
    sendAmount,
    sourceCountryCode,
  });
}

export function formatDeliveryTime(min: number | null, max: number | null): string {
  if (min === null && max === null) return "Varies";
  if (min !== null && max !== null && Math.abs(min - max) < 0.1) {
    if (min < 1) return "Under 1 hour";
    return min < 24 ? `${Math.round(min)} hours` : `${Math.round(min / 24)} days`;
  }
  if (max !== null && min === null) {
    return max < 24 ? `Up to ${Math.round(max)} hours` : `Up to ${Math.round(max / 24)} days`;
  }
  if (min !== null && max !== null) {
    const minLabel = min < 24 ? `${Math.round(min)}h` : `${Math.round(min / 24)}d`;
    const maxLabel = max < 24 ? `${Math.round(max)}h` : `${Math.round(max / 24)}d`;
    return `${minLabel} – ${maxLabel}`;
  }
  if (min !== null) {
    return min < 24 ? `From ${Math.round(min)} hours` : `From ${Math.round(min / 24)} days`;
  }
  return "1–3 days";
}

export function formatCurrency(amount: number, currency: string): string {
  try {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency,
      maximumFractionDigits:
        currency === "JPY" || currency === "KRW" || currency === "INR" ? 0 : 2,
    }).format(amount);
  } catch {
    return `${amount.toFixed(2)} ${currency}`;
  }
}

export function formatRate(rate: number, sourceCurrency: string, targetCurrency: string): string {
  const decimals = sourceCurrency === "JPY" || sourceCurrency === "KWD" || sourceCurrency === "BHD" ? 4 : 2;
  return `1 ${sourceCurrency} = ${rate.toFixed(decimals)} ${targetCurrency}`;
}

export function providerHasAffiliateLink(alias: string): boolean {
  return alias in WISE_ALIAS_TO_AFFILIATE;
}

/** Maps Wise gateway provider aliases to our affiliate provider IDs */
export const WISE_ALIAS_TO_AFFILIATE: Record<string, ProviderId> = {
  wise: "wise",
  remitly: "remitly",
  "world-remit": "worldremit",
  instarem: "instarem",
  xe: "xe",
  "western-union": "western-union",
  xoom: "wise",
  ofx: "wise",
  moneygram: "western-union",
};
