import { headers } from "next/headers";
import { getCorridorByCountryCode, type Corridor } from "./corridors";

const FALLBACK_CORRIDOR_CODE = "US";

export function getCountryCodeFromHeaders(headerList: Headers): string {
  const vercelCountry = headerList.get("x-vercel-ip-country");
  if (vercelCountry && vercelCountry !== "XX") {
    return vercelCountry.toUpperCase();
  }

  const cloudflareCountry = headerList.get("cf-ipcountry");
  if (cloudflareCountry && cloudflareCountry !== "XX") {
    return cloudflareCountry.toUpperCase();
  }

  return FALLBACK_CORRIDOR_CODE;
}

export async function getDetectedCorridor(): Promise<Corridor> {
  const headerList = await headers();
  const countryCode = getCountryCodeFromHeaders(headerList);
  return getCorridorByCountryCode(countryCode) ?? getCorridorByCountryCode(FALLBACK_CORRIDOR_CODE)!;
}
