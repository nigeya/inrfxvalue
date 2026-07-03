import { notFound } from "next/navigation";
import { ComparisonTool } from "@/components/ComparisonTool";
import { CORRIDORS, getCorridorBySlug } from "@/lib/corridors";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return CORRIDORS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const corridor = getCorridorBySlug(slug);
  if (!corridor) return {};

  return {
    title: `Send Money from ${corridor.countryName} to India — Best ${corridor.currency} to INR Rates`,
    description: `Compare the best ${corridor.currency} to INR exchange rates from ${corridor.countryName}. Find the cheapest way to transfer money to India.`,
  };
}

export default async function CorridorPage({ params }: Props) {
  const { slug } = await params;
  const corridor = getCorridorBySlug(slug);
  if (!corridor) notFound();

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="mb-8">
        <p className="text-sm font-medium text-brand-600">{corridor.flag} {corridor.region}</p>
        <h1 className="mt-2 text-3xl font-bold text-slate-900 md:text-4xl">
          Send money from {corridor.countryName} to India
        </h1>
        <p className="mt-3 max-w-2xl text-slate-600">
          Compare live {corridor.currency} to INR rates from banks and money transfer services.
          See fees, exchange rates, and how much your recipient gets in India.
        </p>
      </div>

      <ComparisonTool initialSlug={corridor.slug} initialAmount={corridor.defaultAmount} />

      <section className="mt-12 max-w-none">
        <h2 className="text-2xl font-bold text-slate-900">Why compare before sending to India?</h2>
        <p className="mt-3 text-slate-600 leading-relaxed">
          Banks often charge 3–5% in hidden exchange rate margins. Specialist providers like
          Wise, Remitly, and Instarem typically offer better {corridor.currency} to INR rates
          for transfers from {corridor.countryName}.
        </p>
        <h3 className="mt-6 text-xl font-semibold text-slate-800">Tips for {corridor.countryName} → India transfers</h3>
        <ul className="mt-3 list-disc space-y-2 pl-6 text-slate-600">
          <li>Compare the <strong>recipient amount in INR</strong>, not just the advertised rate</li>
          <li>Larger transfers may qualify for better rates with some providers</li>
          <li>Bank deposit is usually cheapest; cash pickup may cost more</li>
        </ul>
      </section>
    </div>
  );
}
