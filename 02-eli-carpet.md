# 02 — Eli Carpet & Upholstery Cleaning

> **Use with `@TEMPLATE.md`.**

---

## 1. Business Profile

| Field | Value |
|---|---|
| Legal name | Eli Carpet & Upholstery Cleaning |
| Display name | Eli Carpet & Upholstery |
| Phone | (445) 203-2598 |
| Address | 8914 Frankford Ave, Philadelphia, PA 19136 |
| Neighborhood | Mayfair/Holmesburg — Frankford Ave corridor |
| Hours | Mon–Sun 5am–10pm (very wide availability) |
| Google rating | 4.7 ⭐ (38 reviews) |
| Known names | David, Tanner, Grant (lead techs) |
| Slug | `eli-carpet` |
| Subdomain | `eli.meratech.co` |

**Action item:** This is THE local play. Frankford Ave is your literal backyard. The pitch is "I drive past your shop every week." Owner-operated, small, perfect early-client size.

---

## 2. Pitch Angle

**Strongest local hook in the entire list.** 8914 Frankford Ave is in Mayfair/Holmesburg — you might literally know people who work there. Lead with proximity:

> "I'm Jonathan from Mayfair — I drive past your shop on Frankford Ave all the time."

Their 5am–10pm hours signal they hustle hard for jobs. Pitch them on "your website should be working as hard as you are." If they have no website, even better — instant pricing calculator alone seals it.

---

## 3. Brand Direction

Premium boutique feel — warm amber + dark charcoal. Reviews talk about "rental properties," "antique" rugs, careful work. Position as the *craftsman* option:

```ts
brand: {
  primary:    '#1F1A17',   // deep espresso charcoal
  accent:     '#D4A574',   // warm amber gold — premium
  accentDark: '#B8894F',
  cream:      '#FAF6F0',
  stone:      '#E8DFD3',
  charcoal:   '#171311',
  muted:      '#7A6E64',
}
```

Typography: lean into the boutique vibe — consider `Fraunces` for headings instead of Manrope. Body still Inter.

---

## 4. Services

```ts
services: [
  'carpet',
  'upholstery',
  'area-rug',         // multiple reviews mention rug specialization
  'antique-rug',      // unique offering — lean into this
  'stain-removal',
]
```

---

## 5. Real Testimonials (verbatim from Google)

```ts
testimonials: [
  {
    name: 'Rental property owner',
    quote: 'Weve had David cleaning the carpets in our two rental properties here in Philadelphia for a while now, and we honestly wouldnt trust anyone else with the job. His prices are very fair, and you can tell he really cares about making carpets look their best.',
    location: 'Philadelphia',
    stars: 5,
  },
  {
    name: 'Tanner customer',
    quote: 'Tanner took extra care with my carpets, giving them a deep clean that brought back their original color and softness. He also did an amazing job refreshing a few area rugs I thought were beyond saving.',
    location: 'Philadelphia',
    stars: 5,
  },
  {
    name: 'David customer',
    quote: 'David and his co-worker arrived right on time and did an amazing job. They worked carefully and cleaned some tough stains from one area of my carpet, making it look so much better. David even showed me that there were some metal shavings under my reclining sofa, which I didnt know about.',
    location: 'Philadelphia',
    stars: 5,
  },
  {
    name: 'Home seller',
    quote: 'When we were preparing to sell our home, our realtor suggested using Eli Carpet & Upholstery Cleaning for the carpets. Grant was very accommodating with our tight schedule and made the whole process simple and stress-free. They arrived exactly when promised and stuck to the original price.',
    location: 'Philadelphia',
    stars: 5,
  },
  {
    name: 'Apartment customer',
    quote: 'Eli Carpet & Upholstery Cleaning did a fantastic job cleaning the carpet in our one-bedroom apartment. After calling around for quotes, they gave us the best price by far. Grant was able to offer us quick service, with availability as soon as the next day.',
    location: 'Philadelphia',
    stars: 5,
  },
]
```

---

## 6. Hero Copy

```
H1:  Frankford Ave's Carpet Cleaning Craftsmen
Sub: Family-run carpet, upholstery, and antique rug cleaning in
     Mayfair/Holmesburg. Honest prices. Same-day quotes. Open 7 days,
     5am to 10pm — because we know you've got a life.
CTA: Get Instant Estimate  |  Call (445) 203-2598
```

---

## 7. Tagline & Meta

```
tagline:         "Frankford Ave's Carpet Craftsmen"
metaDescription: "Eli Carpet & Upholstery — Mayfair's trusted carpet, upholstery, and antique rug cleaning specialists on Frankford Ave. Open 7 days, 5am–10pm. Fair prices. Call (445) 203-2598."
```

---

## 8. Service Area

- NE Philadelphia neighborhoods (Mayfair, Holmesburg, Tacony, Frankford, Bridesburg, Rhawnhurst, Bustleton)
- Lower Bucks County
- Confirm with owner on call

---

## 9. Three Pillars

```ts
pillars: [
  { name: 'Craftsmanship', desc: 'We treat your antique rug like its our grandmothers. Careful work, every time.' },
  { name: 'Open Late', desc: '5am to 10pm, seven days a week. We work around your schedule.' },
  { name: 'Honest Pricing', desc: 'We stick to our quote. No hidden fees, no upsells.' },
]
```

---

## 10. Open Graph

```
title: Eli Carpet & Upholstery — Frankford Ave Craftsmen
sub:   Carpet · Upholstery · Antique Rugs · Stain Removal
foot:  Mayfair, Philadelphia · (445) 203-2598
```

---

## 11. Pre-Call Checklist

- [ ] Drive by 8914 Frankford Ave before calling (5 min from your place) — note any signage, owner name on door, hours
- [ ] Google "Eli Carpet Philadelphia" — check web presence
- [ ] Confirm subdomain `eli.meratech.co` live
- [ ] OG preview verified

---

## 12. Pitch Script (overlay tweak)

> "Hey, is this David? — This is Jonathan, I'm a Penn student living in Mayfair, I literally drive past your shop on Frankford Ave all the time.
>
> Built you a modern website over the weekend as a portfolio project — instant pricing calculator, mobile-first, looks great on a phone. No pressure, just figured since we're neighbors I'd show you what's possible.
>
> Mind if I text you the link?"

**If David's not the owner:** "Oh — who runs the shop? Mind passing me to them or giving me a good time to call?" Owners of small carpet shops are usually working the trucks, not at the desk. Be patient.
