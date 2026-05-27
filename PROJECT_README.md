# Eli Carpet & Upholstery — Meratech Demo Site

Modern demo website for **Eli Carpet & Upholstery Cleaning**, built from the Meratech template pipeline.

**Live URL:** [eli.meratech.co](https://eli.meratech.co)

## Stack

- Next.js 15 (App Router)
- TypeScript + Tailwind CSS
- shadcn/ui components
- Framer Motion, React Hook Form + Zod
- Leaflet service area map
- Resend email (demo mode without API key)
- Vercel Analytics + Speed Insights

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

Copy `.env.example` to `.env.local` and fill in values for production:

- `RESEND_API_KEY` — email delivery
- `OWNER_EMAIL` — lead notifications
- `DATABASE_URL` — Vercel Postgres (optional for demo)

## Pages

| Route | Description |
|---|---|
| `/` | Home with hero, calculator, services, reviews |
| `/services` | Services overview |
| `/services/[slug]` | Dynamic service detail |
| `/estimate` | Instant calculator + lead form |
| `/about` | About + advantage |
| `/gallery` | Before/after sliders |
| `/reviews` | Full testimonials wall |
| `/contact` | Contact form + map |
| `/privacy` | Privacy policy |
| `/terms` | Terms of service |

## Deploy

1. Push to GitHub as `meratech-eli-carpet`
2. Import to Vercel
3. Add env vars
4. Set custom domain: `eli.meratech.co`

## Business Data

All business-specific content lives in:

- `lib/business.ts`
- `lib/services.ts`
- `lib/testimonials.ts`
- `lib/pricing.ts`

See `02-eli-carpet.md` for the source overlay spec.
