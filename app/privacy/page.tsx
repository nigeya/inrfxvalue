export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="mb-6 text-3xl font-bold text-slate-900">Privacy Policy</h1>
      <div className="space-y-4 text-slate-600 leading-relaxed">
      <p>Last updated: {new Date().toLocaleDateString("en-IN")}</p>
      <p>
        INR FX Value collects minimal data to operate the comparison service. We may use
        analytics to understand site usage and improve our content.
      </p>
      <h2 className="text-xl font-semibold text-slate-800 pt-4">What we collect</h2>
      <ul>
        <li>Anonymous usage data (pages visited, country detected via IP for geo-targeting)</li>
        <li>Affiliate link clicks (provider and corridor, for commission tracking)</li>
      </ul>
      <h2 className="text-xl font-semibold text-slate-800 pt-4">What we do not collect</h2>
      <ul>
        <li>Bank account details or transfer amounts you enter are processed in your browser and not stored on our servers</li>
      </ul>
      <h2 className="text-xl font-semibold text-slate-800 pt-4">Contact</h2>
      <p>For privacy questions, contact us via inrfxvalue.com.</p>
      </div>
    </div>
  );
}
