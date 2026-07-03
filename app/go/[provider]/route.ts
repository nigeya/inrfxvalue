import { NextRequest, NextResponse } from "next/server";
import {
  AFFILIATE_PROVIDERS,
  getAffiliateUrl,
  type ProviderId,
} from "@/lib/affiliate-links";

const VALID_PROVIDERS = new Set(Object.keys(AFFILIATE_PROVIDERS));

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ provider: string }> }
) {
  const { provider } = await params;
  const corridor = request.nextUrl.searchParams.get("corridor");

  if (!VALID_PROVIDERS.has(provider)) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  const affiliateUrl = getAffiliateUrl(provider as ProviderId, corridor ?? undefined);

  // Future: log click to database with corridor, provider, timestamp
  console.log(`[affiliate-click] provider=${provider} corridor=${corridor ?? "none"}`);

  return NextResponse.redirect(affiliateUrl, { status: 302 });
}
