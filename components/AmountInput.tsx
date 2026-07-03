"use client";

type Props = {
  value: number;
  currency: string;
  onChange: (amount: number) => void;
};

export function AmountInput({ value, currency, onChange }: Props) {
  return (
    <div>
      <label htmlFor="amount" className="mb-1 block text-sm font-medium text-slate-700">
        You send ({currency})
      </label>
      <input
        id="amount"
        type="number"
        min={1}
        step={1}
        value={value}
        onChange={(e) => onChange(Math.max(1, Number(e.target.value) || 1))}
        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-100"
      />
    </div>
  );
}
