"use client";

import { useCallback, useEffect, useState } from "react";
import { AmountInput } from "./AmountInput";
import { CountrySelector } from "./CountrySelector";
import { ComparisonTable } from "./ComparisonTable";
import { CORRIDORS, getCorridorBySlug } from "@/lib/corridors";
import type { ComparisonResult } from "@/lib/comparison";

type Props = {
  initialSlug: string;
  initialAmount?: number;
};

export function ComparisonTool({ initialSlug, initialAmount }: Props) {
  const corridor = getCorridorBySlug(initialSlug) ?? CORRIDORS[0];
  const [slug, setSlug] = useState(corridor.slug);
  const [amount, setAmount] = useState(initialAmount ?? corridor.defaultAmount);
  const [data, setData] = useState<ComparisonResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const activeCorridor = getCorridorBySlug(slug) ?? corridor;

  const loadComparison = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams({
        sourceCurrency: activeCorridor.currency,
        sendAmount: String(amount),
        countryCode: activeCorridor.countryCode,
      });
      const res = await fetch(`/api/comparison?${params}`);
      const json = await res.json();
      if (!res.ok) {
        throw new Error(json.error ?? "Failed to load rates");
      }
      setData(json as ComparisonResult);
    } catch (err) {
      setData(null);
      setError(
        err instanceof Error
          ? err.message
          : "Could not load live rates. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }, [activeCorridor.currency, activeCorridor.countryCode, amount]);

  useEffect(() => {
    loadComparison();
  }, [loadComparison]);

  useEffect(() => {
    const next = getCorridorBySlug(slug);
    if (next) setAmount(next.defaultAmount);
  }, [slug]);

  return (
    <div className="space-y-6">
      <div className="card grid gap-4 md:grid-cols-2">
        <CountrySelector value={slug} onChange={setSlug} />
        <AmountInput
          value={amount}
          currency={activeCorridor.currency}
          onChange={setAmount}
        />
      </div>

      <p className="text-sm text-slate-600">
        Comparing live rates to send <strong>{activeCorridor.currency}</strong> from{" "}
        <strong>{activeCorridor.countryName}</strong> to <strong>India (INR)</strong>
      </p>

      {loading && (
        <div className="card animate-pulse text-center text-slate-500">
          Loading live rates…
        </div>
      )}

      {error && (
        <div className="card border-red-200 bg-red-50 text-red-700">{error}</div>
      )}

      {!loading && data && (
        <ComparisonTable
          data={data}
          corridorSlug={activeCorridor.slug}
        />
      )}
    </div>
  );
}
