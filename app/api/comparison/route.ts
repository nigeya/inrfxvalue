import { NextRequest, NextResponse } from "next/server";
import { fetchComparison } from "@/lib/comparison";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const sourceCurrency = searchParams.get("sourceCurrency")?.toUpperCase();
  const sendAmount = Number(searchParams.get("sendAmount"));
  const countryCode = searchParams.get("countryCode") ?? undefined;

  if (!sourceCurrency || !sendAmount || sendAmount <= 0) {
    return NextResponse.json(
      { error: "sourceCurrency and sendAmount are required" },
      { status: 400 }
    );
  }

  try {
    const result = await fetchComparison(sourceCurrency, sendAmount, countryCode);

    return NextResponse.json(result, {
      headers: {
        "Cache-Control": "public, s-maxage=900, stale-while-revalidate=1800",
      },
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to fetch comparison rates";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
