import Link from "next/link";
import { ComparisonTool } from "@/components/ComparisonTool";
import { getDetectedCorridor } from "@/lib/geo";
import { CORRIDORS, getCorridorPagePath } from "@/lib/corridors";

export default async function HomePage() {
  const detected = await getDetectedCorridor();

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <section className="mb-10 text-center">
        <p className="mb-2 text-sm font-medium text-brand-600">
          {detected.flag} Detected: {detected.countryName}
        </p>
        <h1 className="mb-4 text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">
          Find the best rate to send money to India
        </h1>
        <p className="mx-auto max-w-2xl text-lg text-slate-600">
          Compare transfer fees and exchange rates from top providers. See how much your
          family receives in INR — ranked from cheapest to most expensive.
        </p>
      </section>

      <ComparisonTool initialSlug={detected.slug} />

      <section className="mt-16">
        <h2 className="mb-6 text-2xl font-bold text-slate-900">Popular corridors</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {CORRIDORS.slice(0, 9).map((corridor) => (
            <Link
              key={corridor.slug}
              href={getCorridorPagePath(corridor.slug)}
              className="card transition hover:border-brand-300 hover:shadow-md"
            >
              <span className="text-2xl">{corridor.flag}</span>
              <h3 className="mt-2 font-semibold text-slate-900">
                {corridor.countryName} → India
              </h3>
              <p className="text-sm text-slate-500">
                Compare {corridor.currency} to INR rates
              </p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
