import { NextRequest, NextResponse } from "next/server";
import {
  AFFILIATE_PROVIDERS,
  getAffiliateUrl,
  type ProviderId,
} from "@/lib/affiliate-links";
import { buildWiseCompareUrl } from "@/lib/wise-client";

const VALID_PROVIDERS = new Set(Object.keys(AFFILIATE_PROVIDERS));

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ provider: string }> }
) {
  const { provider } = await params;
  const corridor = request.nextUrl.searchParams.get("corridor");
  const sourceCurrency = request.nextUrl.searchParams.get("sourceCurrency");
  const sendAmount = request.nextUrl.searchParams.get("sendAmount");

  if (!VALID_PROVIDERS.has(provider)) {
    if (sourceCurrency && sendAmount) {
      return NextResponse.redirect(
        buildWiseCompareUrl(sourceCurrency, Number(sendAmount))
      );
    }
    return NextResponse.redirect(new URL("/", request.url));
  }

  const affiliateUrl = getAffiliateUrl(provider as ProviderId, corridor ?? undefined);

  console.log(`[affiliate-click] provider=${provider} corridor=${corridor ?? "none"}`);

  return NextResponse.redirect(affiliateUrl, { status: 302 });
}
