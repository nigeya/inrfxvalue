import Link from "next/link";
import type { ComparisonResult } from "@/lib/comparison";
import {
  formatCurrency,
  formatDeliveryTime,
  formatRate,
  WISE_ALIAS_TO_AFFILIATE,
} from "@/lib/comparison";

type Props = {
  data: ComparisonResult;
  corridorSlug?: string;
};

export function ComparisonTable({ data, corridorSlug }: Props) {
  const worstAmount = data.providers.at(-1)?.receivedAmount ?? 0;

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="border-b border-slate-100 bg-slate-50 px-4 py-3 text-sm text-slate-600">
        <span className="font-medium text-slate-800">
          Mid-market rate: {formatRate(data.midMarketRate, data.sourceCurrency, data.targetCurrency)}
        </span>
        <span className="ml-2 text-xs text-slate-500">
          Live data via Wise comparison
        </span>
      </div>

      <div className="hidden md:grid md:grid-cols-[2fr_1fr_1fr_1.2fr_1fr_1.2fr] md:gap-4 md:border-b md:border-slate-100 md:bg-slate-50 md:px-4 md:py-3 md:text-xs md:font-semibold md:uppercase md:tracking-wide md:text-slate-500">
        <span>Provider</span>
        <span>Rate</span>
        <span>Fee</span>
        <span>Recipient gets</span>
        <span>Speed</span>
        <span></span>
      </div>

      <div className="divide-y divide-slate-100">
        {data.providers.map((provider) => {
          const savings = provider.receivedAmount - worstAmount;
          const affiliateId = WISE_ALIAS_TO_AFFILIATE[provider.id];
          const ctaHref = affiliateId
            ? `/go/${affiliateId}${corridorSlug ? `?corridor=${corridorSlug}` : ""}`
            : `https://wise.com/compare/?sourceCurrency=${data.sourceCurrency}&targetCurrency=INR&sendAmount=${data.sendAmount}`;

          return (
            <div
              key={provider.id}
              className={`grid gap-3 px-4 py-4 md:grid-cols-[2fr_1fr_1fr_1.2fr_1fr_1.2fr] md:items-center md:gap-4 ${
                provider.isBest ? "bg-brand-50/60" : ""
              }`}
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-slate-900">{provider.name}</span>
                  {provider.isBest && (
                    <span className="rounded-full bg-brand-600 px-2 py-0.5 text-xs font-medium text-white">
                      Best rate
                    </span>
                  )}
                </div>
                {savings > 0 && provider.isBest && (
                  <p className="mt-1 text-xs text-brand-700">
                    Recipient gets {formatCurrency(savings, "INR")} more vs worst option
                  </p>
                )}
                {provider.markup > 0 && (
                  <p className="mt-1 text-xs text-slate-500">
                    {provider.markup.toFixed(2)}% markup on mid-market rate
                  </p>
                )}
              </div>

              <div className="md:text-sm">
                <span className="text-xs text-slate-500 md:hidden">Rate: </span>
                {provider.rate.toFixed(
                  data.sourceCurrency === "JPY" ? 4 : 2
                )}{" "}
                INR
              </div>

              <div className="md:text-sm">
                <span className="text-xs text-slate-500 md:hidden">Fee: </span>
                {formatCurrency(provider.fee, data.sourceCurrency)}
              </div>

              <div>
                <span className="text-xs text-slate-500 md:hidden">Recipient gets: </span>
                <span className="text-lg font-bold text-slate-900">
                  {formatCurrency(provider.receivedAmount, "INR")}
                </span>
              </div>

              <div className="text-sm text-slate-600">
                <span className="text-xs text-slate-500 md:hidden">Speed: </span>
                {formatDeliveryTime(provider.deliveryMinHours, provider.deliveryMaxHours)}
              </div>

              <div>
                <Link
                  href={ctaHref}
                  className="btn-primary w-full md:w-auto"
                  {...(!affiliateId ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                >
                  {affiliateId ? "Send money" : "View quote"}
                </Link>
              </div>
            </div>
          );
        })}
      </div>

      <div className="border-t border-slate-100 px-4 py-3 text-xs text-slate-500">
        Last updated: {new Date(data.updatedAt).toLocaleString("en-IN")}. Estimates for bank
        transfer pay-in and pay-out only. Rates sourced from{" "}
        <a
          href="https://wise.com/compare/"
          className="text-brand-600 hover:underline"
          target="_blank"
          rel="noopener noreferrer"
        >
          Wise comparison
        </a>
        .
      </div>
    </div>
  );
}
