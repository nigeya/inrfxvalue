# INR FX Value

Compare live money transfer rates to India (INR) from 20+ countries. Find the cheapest provider for your corridor.

**Live site:** [inrfxvalue.com](https://inrfxvalue.com)  
**Repo:** [github.com/nigeya/inrfxvalue](https://github.com/nigeya/inrfxvalue)

## Features

- Geo-detected homepage (shows rates for visitor's country)
- Compare 6+ money transfer providers ranked by recipient INR amount
- 22 global corridors with SEO landing pages
- Affiliate click tracking via `/go/[provider]`
- Wise Comparison API ready (falls back to demo rates without credentials)

## Quick start

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Environment variables

Copy `.env.example` to `.env.local` and fill in:

- `WISE_API_TOKEN` — from [Wise Affiliate Program](https://wise.com/gb/affiliate-program/)
- `AFFILIATE_URL_*` — your partner tracking links

## Deploy (Vercel + Porkbun DNS)

1. Push to GitHub → import in [Vercel](https://vercel.com)
2. Add env vars in Vercel dashboard
3. In Porkbun DNS for `inrfxvalue.com`:
   - `A` `@` → `76.76.21.21`
   - `CNAME` `www` → `cname.vercel-dns.com`

## Stack

Next.js 15 · TypeScript · Tailwind CSS · Vercel
