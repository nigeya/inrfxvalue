import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "INR FX Value — Compare Best Rates to India",
    template: "%s | INR FX Value",
  },
  description:
    "Compare live money transfer rates to India (INR) from 20+ countries. Find the cheapest way to send money home.",
  metadataBase: new URL("https://inrfxvalue.com"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">
        <header className="border-b border-slate-200 bg-white">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
            <Link href="/" className="text-xl font-bold text-brand-700">
              INR FX Value
            </Link>
            <nav className="flex items-center gap-4 text-sm font-medium text-slate-600">
              <Link href="/compare" className="hover:text-brand-700">
                Compare
              </Link>
              <Link href="/disclosure" className="hover:text-brand-700">
                Disclosure
              </Link>
            </nav>
          </div>
        </header>
        <main>{children}</main>
        <footer className="mt-16 border-t border-slate-200 bg-white">
          <div className="mx-auto max-w-6xl px-4 py-8 text-sm text-slate-500">
            <p className="mb-2">
              Rates shown are estimates for bank transfers. We may earn commission when you use
              our links. Not financial advice.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/disclosure" className="hover:text-brand-700">
                Affiliate Disclosure
              </Link>
              <Link href="/privacy" className="hover:text-brand-700">
                Privacy
              </Link>
              <Link href="/terms" className="hover:text-brand-700">
                Terms
              </Link>
            </div>
            <p className="mt-4">© {new Date().getFullYear()} inrfxvalue.com</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
