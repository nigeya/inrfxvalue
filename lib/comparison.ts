import type { ProviderId } from "./affiliate-links";

export type ProviderQuote = {
  id: ProviderId;
  name: string;
  rate: number;
  fee: number;
  markup: number;
  receivedAmount: number;
  deliveryMinHours: number | null;
  deliveryMaxHours: number | null;
  isBest?: boolean;
};

export type ComparisonResult = {
  sourceCurrency: string;
  targetCurrency: string;
  sendAmount: number;
  midMarketRate: number;
  providers: ProviderQuote[];
  updatedAt: string;
  isMock: boolean;
};

// Approximate mid-market rates (INR per 1 unit of source currency) for mock data
const MOCK_MID_MARKET: Record<string, number> = {
  USD: 83.12,
  CAD: 60.45,
  GBP: 105.2,
  EUR: 89.8,
  AED: 22.63,
  SAR: 22.16,
  QAR: 22.84,
  KWD: 270.5,
  OMR: 216.1,
  BHD: 220.4,
  JPY: 0.55,
  AUD: 54.3,
  SGD: 61.8,
  HKD: 10.65,
  MYR: 17.6,
  NZD: 50.2,
  ZAR: 4.55,
  KES: 0.64,
  NGN: 0.052,
};

type ProviderProfile = {
  id: ProviderId;
  name: string;
  feeRate: number;
  markupBps: number;
  speedMin: number;
  speedMax: number;
};

const PROVIDER_PROFILES: ProviderProfile[] = [
  { id: "wise", name: "Wise", feeRate: 0.0045, markupBps: 15, speedMin: 4, speedMax: 24 },
  { id: "remitly", name: "Remitly", feeRate: 0.0, markupBps: 45, speedMin: 2, speedMax: 12 },
  { id: "instarem", name: "Instarem", feeRate: 0.0025, markupBps: 35, speedMin: 6, speedMax: 24 },
  { id: "worldremit", name: "WorldRemit", feeRate: 0.003, markupBps: 55, speedMin: 4, speedMax: 48 },
  { id: "xe", name: "XE Money Transfer", feeRate: 0.005, markupBps: 65, speedMin: 24, speedMax: 72 },
  { id: "western-union", name: "Western Union", feeRate: 0.008, markupBps: 120, speedMin: 1, speedMax: 24 },
];

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

export function getMockMidMarketRate(sourceCurrency: string): number {
  return MOCK_MID_MARKET[sourceCurrency] ?? 1;
}

export function buildMockComparison(
  sourceCurrency: string,
  sendAmount: number,
  targetCurrency = "INR"
): ComparisonResult {
  const midMarketRate = getMockMidMarketRate(sourceCurrency);

  const providers: ProviderQuote[] = PROVIDER_PROFILES.map((profile) => {
    const fee = round2(Math.max(sendAmount * profile.feeRate, sourceCurrency === "JPY" ? 500 : 2));
    const markup = profile.markupBps / 10000;
    const rate = round2(midMarketRate * (1 - markup));
    const receivedAmount = round2((sendAmount - fee) * rate);

    return {
      id: profile.id,
      name: profile.name,
      rate,
      fee,
      markup: round2(markup * 100),
      receivedAmount,
      deliveryMinHours: profile.speedMin,
      deliveryMaxHours: profile.speedMax,
    };
  }).sort((a, b) => b.receivedAmount - a.receivedAmount);

  if (providers.length > 0) {
    providers[0].isBest = true;
  }

  return {
    sourceCurrency,
    targetCurrency,
    sendAmount,
    midMarketRate,
    providers,
    updatedAt: new Date().toISOString(),
    isMock: true,
  };
}

export async function fetchComparison(
  sourceCurrency: string,
  sendAmount: number,
  sourceCountryCode?: string
): Promise<ComparisonResult> {
  const hasWiseCredentials =
    process.env.WISE_API_TOKEN && process.env.WISE_API_BASE_URL;

  if (hasWiseCredentials) {
    try {
      const { fetchWiseComparison } = await import("./wise-client");
      return await fetchWiseComparison({
        sourceCurrency,
        sendAmount,
        sourceCountryCode,
      });
    } catch (error) {
      console.error("Wise API failed, falling back to mock:", error);
    }
  }

  return buildMockComparison(sourceCurrency, sendAmount);
}

export function formatDeliveryTime(min: number | null, max: number | null): string {
  if (min === null && max === null) return "Varies";
  if (min !== null && max !== null && min === max) {
    return min < 24 ? `${min} hours` : `${Math.round(min / 24)} days`;
  }
  if (max !== null && min === null) return `Up to ${max < 24 ? `${max} hours` : `${Math.round(max / 24)} days`}`;
  if (min !== null && max !== null) {
    const minLabel = min < 24 ? `${min}h` : `${Math.round(min / 24)}d`;
    const maxLabel = max < 24 ? `${max}h` : `${Math.round(max / 24)}d`;
    return `${minLabel} – ${maxLabel}`;
  }
  return "1–3 days";
}

export function formatCurrency(amount: number, currency: string): string {
  try {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency,
      maximumFractionDigits: currency === "JPY" || currency === "KRW" ? 0 : 2,
    }).format(amount);
  } catch {
    return `${amount.toFixed(2)} ${currency}`;
  }
}

export function formatRate(rate: number): string {
  return rate.toFixed(4);
}
