export type Corridor = {
  slug: string;
  countryCode: string;
  countryName: string;
  currency: string;
  currencySymbol: string;
  defaultAmount: number;
  flag: string;
  region: string;
};

export const TARGET_CURRENCY = "INR";
export const TARGET_COUNTRY = "India";

export const CORRIDORS: Corridor[] = [
  { slug: "united-states", countryCode: "US", countryName: "United States", currency: "USD", currencySymbol: "$", defaultAmount: 1000, flag: "🇺🇸", region: "Americas" },
  { slug: "canada", countryCode: "CA", countryName: "Canada", currency: "CAD", currencySymbol: "C$", defaultAmount: 1000, flag: "🇨🇦", region: "Americas" },
  { slug: "united-kingdom", countryCode: "GB", countryName: "United Kingdom", currency: "GBP", currencySymbol: "£", defaultAmount: 1000, flag: "🇬🇧", region: "Europe" },
  { slug: "germany", countryCode: "DE", countryName: "Germany", currency: "EUR", currencySymbol: "€", defaultAmount: 1000, flag: "🇩🇪", region: "Europe" },
  { slug: "france", countryCode: "FR", countryName: "France", currency: "EUR", currencySymbol: "€", defaultAmount: 1000, flag: "🇫🇷", region: "Europe" },
  { slug: "netherlands", countryCode: "NL", countryName: "Netherlands", currency: "EUR", currencySymbol: "€", defaultAmount: 1000, flag: "🇳🇱", region: "Europe" },
  { slug: "ireland", countryCode: "IE", countryName: "Ireland", currency: "EUR", currencySymbol: "€", defaultAmount: 1000, flag: "🇮🇪", region: "Europe" },
  { slug: "uae", countryCode: "AE", countryName: "United Arab Emirates", currency: "AED", currencySymbol: "AED", defaultAmount: 5000, flag: "🇦🇪", region: "Middle East" },
  { slug: "saudi-arabia", countryCode: "SA", countryName: "Saudi Arabia", currency: "SAR", currencySymbol: "SAR", defaultAmount: 5000, flag: "🇸🇦", region: "Middle East" },
  { slug: "qatar", countryCode: "QA", countryName: "Qatar", currency: "QAR", currencySymbol: "QAR", defaultAmount: 5000, flag: "🇶🇦", region: "Middle East" },
  { slug: "kuwait", countryCode: "KW", countryName: "Kuwait", currency: "KWD", currencySymbol: "KWD", defaultAmount: 500, flag: "🇰🇼", region: "Middle East" },
  { slug: "oman", countryCode: "OM", countryName: "Oman", currency: "OMR", currencySymbol: "OMR", defaultAmount: 500, flag: "🇴🇲", region: "Middle East" },
  { slug: "bahrain", countryCode: "BH", countryName: "Bahrain", currency: "BHD", currencySymbol: "BHD", defaultAmount: 500, flag: "🇧🇭", region: "Middle East" },
  { slug: "japan", countryCode: "JP", countryName: "Japan", currency: "JPY", currencySymbol: "¥", defaultAmount: 100000, flag: "🇯🇵", region: "Asia-Pacific" },
  { slug: "australia", countryCode: "AU", countryName: "Australia", currency: "AUD", currencySymbol: "A$", defaultAmount: 1000, flag: "🇦🇺", region: "Asia-Pacific" },
  { slug: "singapore", countryCode: "SG", countryName: "Singapore", currency: "SGD", currencySymbol: "S$", defaultAmount: 1000, flag: "🇸🇬", region: "Asia-Pacific" },
  { slug: "hong-kong", countryCode: "HK", countryName: "Hong Kong", currency: "HKD", currencySymbol: "HK$", defaultAmount: 10000, flag: "🇭🇰", region: "Asia-Pacific" },
  { slug: "malaysia", countryCode: "MY", countryName: "Malaysia", currency: "MYR", currencySymbol: "RM", defaultAmount: 5000, flag: "🇲🇾", region: "Asia-Pacific" },
  { slug: "new-zealand", countryCode: "NZ", countryName: "New Zealand", currency: "NZD", currencySymbol: "NZ$", defaultAmount: 1000, flag: "🇳🇿", region: "Asia-Pacific" },
  { slug: "south-africa", countryCode: "ZA", countryName: "South Africa", currency: "ZAR", currencySymbol: "R", defaultAmount: 10000, flag: "🇿🇦", region: "Africa" },
  { slug: "kenya", countryCode: "KE", countryName: "Kenya", currency: "KES", currencySymbol: "KSh", defaultAmount: 100000, flag: "🇰🇪", region: "Africa" },
  { slug: "nigeria", countryCode: "NG", countryName: "Nigeria", currency: "NGN", currencySymbol: "₦", defaultAmount: 500000, flag: "🇳🇬", region: "Africa" },
];

export function getCorridorBySlug(slug: string): Corridor | undefined {
  return CORRIDORS.find((c) => c.slug === slug);
}

export function getCorridorByCountryCode(code: string): Corridor | undefined {
  return CORRIDORS.find((c) => c.countryCode.toUpperCase() === code.toUpperCase());
}

export function getCorridorPagePath(slug: string): string {
  return `/send-money-from-${slug}-to-india`;
}
