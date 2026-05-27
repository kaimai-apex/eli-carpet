# TEMPLATE.md — Meratech Demo Build Template

This is the **shared base spec** for every local-business demo Meratech ships. Each business gets its own overlay file (`01-*.md` through `08-*.md`) that references THIS file for tech stack, components, design system, and upgrades. The overlay only contains business-specific data (name, address, services, testimonials, brand colors).

---

## How to use this template (Cursor workflow)

1. Open the business overlay (e.g. `01-dc-carpet-care.md`) in Cursor
2. Reference both files: `@TEMPLATE.md @01-dc-carpet-care.md`
3. Tell Cursor: *"Build the project per TEMPLATE.md, using the business profile, brand, services, and testimonials from the overlay."*
4. Deploy to Vercel as a separate project per business
5. Wire each to a subdomain like `dccarpet.meratech.co`, `eli.meratech.co`, etc.

**Project structure (same for every demo):**

```
{business-slug}/
  app/
    page.tsx                     Home
    services/page.tsx
    services/[slug]/page.tsx     Dynamic service detail
    estimate/page.tsx
    about/page.tsx
    contact/page.tsx
    gallery/page.tsx
    reviews/page.tsx
    layout.tsx                   Metadata, fonts, OG
    opengraph-image.tsx          Dynamic OG (see §11)
  components/
    layout/Header.tsx
    layout/Footer.tsx
    home/Hero.tsx
    home/TrustStrip.tsx
    home/ValuePillars.tsx
    home/ServicesGrid.tsx
    home/BeforeAfterShowcase.tsx
    home/Advantage.tsx
    home/ReviewsWall.tsx
    home/ServiceAreaMap.tsx
    home/FinalCTA.tsx
    shared/EstimateCalculator.tsx
    shared/EstimateForm.tsx
    shared/ContactForm.tsx
    shared/BeforeAfterSlider.tsx
    shared/ReviewCard.tsx
    shared/ServiceCard.tsx
    shared/PhoneButton.tsx
    shared/StarRating.tsx
    shared/FAQ.tsx
    chat/ChatWidget.tsx          Phase 2 stub
    ui/                          shadcn primitives
  lib/
    business.ts                  Single source of truth — see overlay
    services.ts
    testimonials.ts
    pricing.ts
    schema.ts
    db.ts
    email.ts
  public/
    legacy/                      Pulled assets from old site
    og.png                       Static OG fallback
```

---

## 1. Tech Stack (universal)

| Layer | Choice |
|---|---|
| Framework | Next.js 14+ App Router |
| Language | TypeScript |
| Styling | Tailwind CSS + shadcn/ui |
| Animation | Framer Motion |
| Forms | React Hook Form + Zod |
| Email | Resend |
| Lead storage | Vercel Postgres |
| Chat (Phase 2) | Anthropic API (`claude-sonnet-4-5`) |
| SMS (Phase 2) | Twilio |
| Analytics | Vercel Analytics + PostHog |
| Maps | Mapbox or Leaflet + OSM |
| Icons | lucide-react |
| Fonts | Inter (body) + Manrope (heads) — unless overlay specifies otherwise |
| Image compare | `react-compare-slider` |

---

## 2. Design System (per-business via overlay)

Each overlay supplies a unique color palette so the 8 demos visually distinct. Common tokens that stay the same:

- 8pt grid, `py-20 md:py-28` sections, `max-w-7xl` containers
- `rounded-2xl` / `rounded-3xl` for hero elements
- Subtle shadows, generous whitespace
- WCAG AA contrast on all text
- `prefers-reduced-motion` respected

Typography defaults (overridable in overlay):
- Headings: Manrope 600/700/800
- Body: Inter 400/500, line-height 1.6
- Numbers/prices: tabular-nums

---

## 3. Sitemap (universal)

```
/                        Home
/services                Services overview
/services/[slug]         Service detail (template, data-driven)
/estimate                Instant calculator + form
/about                   About + advantage merged
/gallery                 Photos + before/after sliders
/reviews                 Full testimonials wall
/contact                 Contact + map + hours
/privacy                 Privacy policy
/terms                   Terms
```

---

## 4. Home Page Structure (universal sections, business-specific content)

1. **Sticky nav** — logo · services · gallery · reviews · contact · phone button · primary CTA
2. **Hero** — H1 (overlay-specific), sub-headline, two CTAs (Get Instant Estimate / Call phone), trust strip beneath, hero image or video
3. **Trust strip** — ratings, licenses, "licensed/insured/bonded" badges, years in business
4. **3-pillar value props** — overlay defines 3 pillars (Powerful · Complete · Safe, or business-specific)
5. **Instant Estimate Calculator** — see §5
6. **Services grid** — N cards (overlay defines which services apply)
7. **Before/After showcase** — 3-4 sliders
8. **The {Business} Advantage** — 3 numbered points (overlay copy)
9. **Reviews wall** — 6-9 real testimonials from overlay
10. **Service area map** — counties highlighted per overlay
11. **Final CTA banner** — phone + estimate button
12. **Footer** — NAP, license, social, copyright

---

## 5. Instant Estimate Calculator (the demo centerpiece)

The single most important feature. Same component, different defaults per business.

**Inputs:**
- Service type (overlay specifies which services this business offers)
- Home size: bedrooms slider 1–6+ OR sq ft input
- Add-ons: pet treatment, scotchguard, deodorizer, stairs, etc.

**Output:**
- `Your estimate: $X – $Y`
- Disclaimer: "Final price confirmed in 60-second visit. No hidden fees."
- "Lock this in" CTA → pre-fills the full form

**Base pricing (overrides allowed in overlay — start here):**

```ts
const BASE = {
  carpet:    { perRoom: 45, min: 99 },
  upholstery:{ perItem: 65, min: 89 },
  airDuct:   { perVent: 35, min: 299 },
  dryerVent: { flat: 149 },
  tileGrout: { perSqFt: 1.25, min: 199 },
  rug:       { perSqFt: 3.50, min: 75 },
  hardwood:  { perSqFt: 0.85, min: 149 },
}
const ADDONS = { pet: 25, scotchguard: 0.15, deodorizer: 15, stairs: 35 }
```

Build as `<EstimateCalculator services={...} pricing={...} />` — config from `lib/business.ts`.

---

## 6. Key Upgrades (same for every demo — the modernization pitch)

These are the same across all 8 demos. They're WHY the pitch lands.

1. **Instant Estimate Calculator** (§5) — replaces static estimate forms
2. **AI Chat Widget** (Phase 2 stub) — floating bubble bottom-right, "Coming soon" state for demo, full build is paid Phase 2
3. **SMS Automation** (Phase 2, behind feature flag) — Twilio confirmations + reminders, `SMS_ENABLED=false` for demo
4. **Google Reviews live feed** (optional) — Places API, ISR every 24h, fallback to hardcoded
5. **Service Area Map** — interactive Mapbox/Leaflet with shaded county polygons
6. **Schema.org structured data** — `LocalBusiness`, `Service`, `Review`, `AggregateRating`
7. **Performance** — Lighthouse 95+ on mobile, sub-1.5s LCP on 4G

---

## 7. Components (one set, reused across 8 demos)

See `components/` tree in the structure above. All driven by `lib/business.ts` so swapping businesses = swapping one config file.

---

## 8. Data Layer Pattern

```ts
// lib/business.ts — different per business, same SHAPE
export const business = {
  slug: 'dc-carpet-care',
  legalName: 'DC Carpet Care LLC',
  displayName: 'DC Carpet Care',
  tagline: '...',
  phone: '(215) 901-3313',
  phoneRaw: '2159013313',
  email: '...',
  address: { street: '...', city: '...', state: 'PA', zip: '...' },
  geo: { lat: 0, lng: 0 },
  hours: { mon: '...', ... },
  license: '...',
  ownerName: '...',
  yearsInBusiness: 0,
  serviceArea: ['Philadelphia', 'Montgomery County', ...],
  brand: { primary: '...', accent: '...', cream: '...' },
  pillars: [{ name: '...', desc: '...' }, ...],
  advantagePoints: ['...', '...', '...'],
  social: { facebook: '...', instagram: '...' },
}

// lib/services.ts — array of services this business offers
// lib/testimonials.ts — real reviews from Google
// lib/pricing.ts — calculator defaults (can override TEMPLATE base)
```

This pattern means **one engine, eight businesses**. Cursor only needs to fill the data files.

---

## 9. Forms & Integrations (universal)

- Estimate form: writes to Vercel Postgres + emails owner via Resend + sends customer confirmation
- TCPA-compliant marketing & non-marketing SMS opt-in checkboxes (verbatim language)
- Contact form: same pipeline, simpler payload
- Honeypot field + rate limiting (Vercel KV or simple IP throttle)

---

## 10. Environment Variables (per project)

```bash
RESEND_API_KEY=
RESEND_FROM_EMAIL=demos@meratech.co
OWNER_EMAIL=                    # from overlay — owner's actual email
DATABASE_URL=
ANTHROPIC_API_KEY=
TWILIO_ACCOUNT_SID=
TWILIO_AUTH_TOKEN=
TWILIO_FROM_NUMBER=
SMS_ENABLED=false               # demo flag
GOOGLE_PLACES_API_KEY=
NEXT_PUBLIC_MAPBOX_TOKEN=
NEXT_PUBLIC_POSTHOG_KEY=
```

---

## 11. Open Graph & Metadata (CRITICAL for SMS previews)

**Lesson from KC demo:** when you text the link, iMessage shows the OG image. Without one, it picks a random photo from the page. Always set explicitly.

```tsx
// app/opengraph-image.tsx — dynamic per business
import { ImageResponse } from 'next/og'
import { business } from '@/lib/business'

export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function Image() {
  return new ImageResponse(
    (
      <div style={{
        background: business.brand.primary,
        width: '100%', height: '100%',
        display: 'flex', flexDirection: 'column',
        justifyContent: 'center', alignItems: 'center',
        color: 'white', fontFamily: 'sans-serif', padding: 80,
      }}>
        <div style={{ fontSize: 72, fontWeight: 800 }}>{business.displayName}</div>
        <div style={{ fontSize: 36, marginTop: 16, color: business.brand.accent }}>
          {business.tagline}
        </div>
        <div style={{ fontSize: 24, marginTop: 24, opacity: 0.85 }}>
          {business.address.city}, {business.address.state} · {business.phone}
        </div>
      </div>
    ),
    { ...size }
  )
}
```

And in `app/layout.tsx`:

```tsx
export const metadata: Metadata = {
  title: `${business.displayName} — ${business.tagline}`,
  description: business.metaDescription,
  openGraph: {
    title: `${business.displayName} — ${business.tagline}`,
    description: business.metaDescription,
    url: `https://${business.slug}.meratech.co`,
    siteName: business.displayName,
    locale: 'en_US',
    type: 'website',
  },
  twitter: { card: 'summary_large_image' },
}
```

---

## 12. Deployment (Vercel — repeat for each business)

1. `git init` → push to a GitHub repo named `meratech-{business-slug}`
2. Vercel → Import → Next.js auto-detects
3. Add env vars from §10
4. Add custom subdomain: `{slug}.meratech.co` (CNAME at Cloudflare, gray cloud)
5. Enable Vercel Analytics + Speed Insights
6. Test the OG image with `https://www.opengraph.xyz/url/https%3A%2F%2F{slug}.meratech.co`

---

## 13. Definition of Done (per business)

- [ ] All sitemap pages exist with overlay content
- [ ] Lighthouse mobile: Perf ≥ 90, A11y ≥ 95, Best Practices ≥ 95, SEO = 100
- [ ] Instant Estimate Calculator works, "Lock this in" pre-fills form
- [ ] Estimate form writes to DB + emails owner + confirms customer
- [ ] At least 6 real testimonials present
- [ ] Service area map renders with all counties highlighted
- [ ] Phone CTA is `tel:` everywhere
- [ ] Trust badges visible above the fold
- [ ] Schema.org validates on Google Rich Results Test
- [ ] OG image renders correctly when URL is shared in iMessage/SMS
- [ ] Fully responsive 320px → 2560px
- [ ] Deployed at `{slug}.meratech.co` with valid SSL

---

## 14. Build Order (per project)

1. Clone the KC project as a starter template
2. Update `lib/business.ts`, `lib/services.ts`, `lib/testimonials.ts` from the overlay
3. Swap brand colors in `tailwind.config.ts`
4. Pull assets from existing site (if any) into `/public/legacy/`
5. Update OG image generator with new colors/copy
6. Verify all sitemap pages
7. Deploy + test OG preview
8. Subdomain DNS
9. Ship

---

## 15. Pitch Pricing (consistent across demos)

| Tier | Price | Use case |
|---|---|---|
| **Starter** | $2,500 + $149/mo | First few clients (you need the case study) |
| **Standard** | $3,500 + $249/mo | Site + monthly performance reports |
| **Pro** | $4,500 + $349/mo | Site + managed SEO + review automation |

Cold-call rule: **don't quote price first.** Get them to look at the demo. Then send a 3-tier one-pager.

---

## 16. Out of Scope for V1 (upsells, every demo)

1. AI chat widget (live) — $1.5k build or $99/mo
2. SMS automation pipeline — $199/mo
3. Google Business Profile + review automation — $299/mo
4. Local SEO content engine — $499/mo
5. n8n lead automation backend — $499 setup + $99/mo
6. Online booking with calendar sync — $1k
7. Stripe payments for plans/services — $1.5k
