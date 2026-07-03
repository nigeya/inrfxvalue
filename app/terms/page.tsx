export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="mb-6 text-3xl font-bold text-slate-900">Terms of Use</h1>
      <div className="space-y-4 text-slate-600 leading-relaxed">
      <p>
        By using inrfxvalue.com, you agree to these terms. The site provides informational
        comparisons only and does not constitute financial advice.
      </p>
      <h2 className="text-xl font-semibold text-slate-800 pt-4">No warranty</h2>
      <p>
        Exchange rates and fees are estimates. Always verify the final quote on the provider&apos;s
        website before sending money.
      </p>
      <h2 className="text-xl font-semibold text-slate-800 pt-4">Third-party services</h2>
      <p>
        Transfers are completed through third-party providers. We are not responsible for
        their services, fees, or delivery times.
      </p>
      <h2 className="text-xl font-semibold text-slate-800 pt-4">Limitation of liability</h2>
      <p>
        INR FX Value is provided &quot;as is&quot; without warranties. We are not liable for
        decisions made based on information on this site.
      </p>
      </div>
    </div>
  );
}
