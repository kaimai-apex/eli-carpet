# Meratech Demo Pipeline — 8 Philly Carpet Cleaners

This bundle contains everything you need to build 8 modernized carpet-cleaning demo sites, ship them to Vercel under `meratech.co` subdomains, and pitch them via the cold outreach playbook.

---

## Files in this bundle

```
TEMPLATE.md                  ← The shared base. Tech stack, components, design system. READ FIRST.
01-dc-carpet-care.md         ← DC Carpet Care LLC, NE Philly (Brandon/Billy/Dave)
02-eli-carpet.md             ← Eli Carpet, Frankford Ave (David/Tanner/Grant) — local play
03-aladdins-carpet.md        ← Aladdin's, Summerdale (Radisson commercial angle)
04-cahills-carpet.md         ← Cahill's, Huntingdon Valley (Bill — biggest fish)
05-clean-carpet-techs.md     ← Clean Carpet Techs, West Philly (Victor — solo operator)
06-steamit-carpet.md         ← SteamIt, Roxborough (young/growth pitch)
07-cm-cleaning.md            ← CM Cleaning, Frankford (Ziggy — multi-service)
08-steam-hippo.md            ← Steam Hippo, Levittown (Izik — best brand, showcase build)
README.md                    ← This file
```

---

## How each spec works

Every business overlay (`01-*.md` through `08-*.md`) is a **thin layer on top of `TEMPLATE.md`**. The overlay contains ONLY what's business-specific:

- Business profile (name, address, phone, owner, hours)
- Pitch angle (the specific wedge for that owner)
- Brand colors (every demo gets a distinct palette)
- Services they actually offer
- Real testimonials pulled from their Google reviews
- Hero copy
- Three pillars
- Pre-call checklist
- Pitch script tweaks for that specific call

**Tech stack, components, calculator logic, sitemap, deployment, definition of done — all in `TEMPLATE.md`.** Don't re-read it for each business.

---

## Cursor workflow

For each business, in this order:

1. Clone your KC Carpet repo as a starter: `cp -r kc-carpet meratech-{slug}`
2. Open the new project in Cursor
3. Reference both files in your Cursor prompt:
   ```
   @TEMPLATE.md @01-dc-carpet-care.md
   
   Build this project. Update lib/business.ts, lib/services.ts, 
   lib/testimonials.ts, and tailwind.config.ts per the overlay. 
   Update all hero copy. Generate the OG image with the new brand colors.
   ```
4. Verify locally
5. Push to GitHub as `meratech-{slug}`
6. Deploy to Vercel
7. Wire subdomain at Cloudflare (`{slug}.meratech.co`, CNAME, gray cloud)
8. Test OG preview on iMessage
9. Run pre-call checklist
10. Make the call

**Estimated time per build:** 45-90 min once you've done the first one. Most of that is asset gathering + testing, not coding.

---

## Build priority (recommended order)

Don't ship all 8 at once. Build in waves so you can iterate based on what's working:

### Wave 1 — local plays (ship today/tomorrow)
1. **02 - Eli Carpet** — Frankford Ave, your backyard. Strongest local wedge.
2. **01 - DC Carpet Care** — NE Philly, owner-operated sweet spot.

Run these two pitches first. Take notes on objections. Refine the spec before the next wave.

### Wave 2 — established businesses (ship this week)
3. **04 - Cahill's** — biggest fish, requires confident pitch
4. **08 - Steam Hippo** — best brand opportunity, becomes your showcase
5. **07 - CM Cleaning** — multi-service angle, biggest review count

### Wave 3 — opportunistic (ship next week)
6. **03 - Aladdin's** — Radisson commercial wedge
7. **05 - Clean Carpet Techs** — solo operator, time-back pitch
8. **06 - SteamIt** — peer-to-peer pitch, growth angle

---

## Decision tree before each call

```
┌─────────────────────────────────────────────────────┐
│ Has the demo been deployed to {slug}.meratech.co?   │
│  NO  → build it first                               │
│  YES → continue                                     │
└─────────────────────────────────────────────────────┘
              │
              ▼
┌─────────────────────────────────────────────────────┐
│ Did you Google their current site & screenshot it?  │
│  NO  → do it now (60 sec)                           │
│  YES → continue                                     │
└─────────────────────────────────────────────────────┘
              │
              ▼
┌─────────────────────────────────────────────────────┐
│ Has the OG preview been tested on a real phone?     │
│  NO  → text yourself the link, confirm it renders   │
│  YES → continue                                     │
└─────────────────────────────────────────────────────┘
              │
              ▼
┌─────────────────────────────────────────────────────┐
│ Is it between 9am–11:30am OR 2pm–3:30pm weekday?    │
│  NO  → wait for the next window                     │
│  YES → MAKE THE CALL                                │
└─────────────────────────────────────────────────────┘
```

---

## Tracking sheet (set this up in Notion/Sheets before calls)

| # | Business | Demo URL | Called | Texted | Reply? | Tier interested | Next step | $ |
|---|---|---|---|---|---|---|---|---|
| 01 | DC Carpet | dccarpet.meratech.co | | | | | | |
| 02 | Eli Carpet | eli.meratech.co | | | | | | |
| 03 | Aladdin's | aladdins.meratech.co | | | | | | |
| 04 | Cahill's | cahills.meratech.co | | | | | | |
| 05 | Clean Carpet Techs | cleancarpettechs.meratech.co | | | | | | |
| 06 | SteamIt | steamit.meratech.co | | | | | | |
| 07 | CM Cleaning | cmcleaning.meratech.co | | | | | | |
| 08 | Steam Hippo | steamhippo.meratech.co | | | | | | |

You'll learn more from this sheet after 20 calls than from any sales book.

---

## Pricing tiers (universal — same across all 8)

| Tier | Build | Monthly | Best fit |
|---|---|---|---|
| **Starter** | $2,500 | $149/mo | Eli, Clean Carpet Techs, SteamIt, DC Carpet (smaller ops) |
| **Standard** | $3,500 | $249/mo | Aladdin's, CM Cleaning (mid-size, multi-service) |
| **Pro** | $4,500 | $349/mo | Cahill's, Steam Hippo (established, growth-ready) |

Don't quote on the first call. Get them to look at the demo first, THEN follow up with a 3-tier one-pager via email or text.

---

## After the first 8 — scaling the playbook

Once you've closed 1-2 of these, the next 20 demos are 10x easier:

1. **Real case studies.** "I built this for [Cahill's] in Huntingdon Valley. Here's the live site. Here's what it did for their leads in 30 days."
2. **Faster builds.** You'll have the template humming. New business → 30-min spin-up.
3. **Real testimonials.** "Bill at Cahill's says..." beats any cold pitch.
4. **Bigger asks.** Pro tier becomes the default after demo #3.

The first close is the hardest. Everything compounds after.

---

## Adjacent verticals (after these 8)

Same template, different trade. Once carpet cleaners are tapped:

- HVAC / heating & cooling
- Plumbers
- Pest control
- Junk removal
- Roofers
- Painters
- Power washing
- Tree services
- Locksmiths

Every one of these has the same dynamic: established local owner, weak web presence, time-poor, lead-flow obsessed. The KC template adapts to any of them with overlay swaps.

---

## One last thing

This bundle is your **product**. Treat it like one. If a pitch fails, update the template. If a phrase lands, codify it. After 50 calls, you'll have the playbook that gets Meratech to recurring revenue.

Go ship.
