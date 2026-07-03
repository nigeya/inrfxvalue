export type ProviderId =
  | "wise"
  | "remitly"
  | "worldremit"
  | "instarem"
  | "xe"
  | "western-union";

export type AffiliateProvider = {
  id: ProviderId;
  name: string;
  signupUrl: string;
  description: string;
};

export const AFFILIATE_PROVIDERS: Record<ProviderId, AffiliateProvider> = {
  wise: {
    id: "wise",
    name: "Wise",
    signupUrl: "https://wise.com/",
    description: "Low fees and mid-market exchange rates",
  },
  remitly: {
    id: "remitly",
    name: "Remitly",
    signupUrl: "https://www.remitly.com/",
    description: "Fast transfers with competitive India rates",
  },
  worldremit: {
    id: "worldremit",
    name: "WorldRemit",
    signupUrl: "https://www.worldremit.com/",
    description: "Multiple payout options across India",
  },
  instarem: {
    id: "instarem",
    name: "Instarem",
    signupUrl: "https://www.instarem.com/",
    description: "Popular for Asia-Pacific corridors",
  },
  xe: {
    id: "xe",
    name: "XE Money Transfer",
    signupUrl: "https://www.xe.com/money-transfer/",
    description: "Trusted FX brand with bank transfers",
  },
  "western-union": {
    id: "western-union",
    name: "Western Union",
    signupUrl: "https://www.westernunion.com/",
    description: "Cash pickup and bank deposit options",
  },
};

export function getAffiliateUrl(providerId: ProviderId, corridor?: string): string {
  const provider = AFFILIATE_PROVIDERS[providerId];
  const affiliateBase = process.env[`AFFILIATE_URL_${providerId.toUpperCase().replace("-", "_")}`];
  if (affiliateBase) {
    const url = new URL(affiliateBase);
    if (corridor) url.searchParams.set("corridor", corridor);
    return url.toString();
  }
  return provider.signupUrl;
}
