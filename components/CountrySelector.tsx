"use client";

import { CORRIDORS } from "@/lib/corridors";

type Props = {
  value: string;
  onChange: (slug: string) => void;
};

export function CountrySelector({ value, onChange }: Props) {
  const regions = [...new Set(CORRIDORS.map((c) => c.region))];

  return (
    <div>
      <label htmlFor="country" className="mb-1 block text-sm font-medium text-slate-700">
        Sending from
      </label>
      <select
        id="country"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-100"
      >
        {regions.map((region) => (
          <optgroup key={region} label={region}>
            {CORRIDORS.filter((c) => c.region === region).map((corridor) => (
              <option key={corridor.slug} value={corridor.slug}>
                {corridor.flag} {corridor.countryName} ({corridor.currency})
              </option>
            ))}
          </optgroup>
        ))}
      </select>
    </div>
  );
}
