import { ComparisonTool } from "@/components/ComparisonTool";
import { CORRIDORS } from "@/lib/corridors";

export const metadata = {
  title: "Compare Money Transfer Rates to India",
};

export default function ComparePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="mb-2 text-3xl font-bold text-slate-900">Compare rates to India</h1>
      <p className="mb-8 text-slate-600">
        Select your country and amount to see which provider gives the best INR rate.
      </p>
      <ComparisonTool initialSlug={CORRIDORS[0].slug} />
    </div>
  );
}
