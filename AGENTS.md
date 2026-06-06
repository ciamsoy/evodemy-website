# Evodemy Website — Handoff Documentation

## Project Overview

Marketing website for **Evodemy**, a Digital Advertising Agency based in Surabaya, Indonesia. The site is bilingual (Indonesian + English), presents the agency's services, and drives contact via WhatsApp.

**Live domain:** evodemy.com  
**Stack:** Next.js 16 (App Router) · React 19 · Tailwind CSS 4 · next-intl 4 · TypeScript  
**Dev server port:** 3001 (port 3000 may be occupied by another project on this machine)

---

## Running the Project

```bash
npm run dev          # starts on :3000 (or :3001 if 3000 is taken)
npm run build        # production build
npm run start        # serve production build
```

Open `http://localhost:3001/id` (Indonesian) or `http://localhost:3001/en` (English).

---

## File Structure

```
src/
├── app/
│   ├── [locale]/
│   │   ├── layout.tsx          # locale shell: fonts, Header, Footer, ScrollReveal, JsonLd
│   │   ├── page.tsx            # home page: Hero + About + Services + CTA
│   │   ├── about/page.tsx      # /about route
│   │   ├── contact/page.tsx    # /contact route
│   │   └── privacy-policy/     # /privacy-policy route
│   ├── layout.tsx              # root layout (minimal)
│   ├── page.tsx                # redirects / → /id
│   ├── robots.ts               # SEO robots
│   └── sitemap.ts              # SEO sitemap
│
├── components/
│   ├── ServicesSection.tsx     # tabbed services with auto-cycle, expandable detail, sticky image
│   ├── HeroPhoto.tsx           # default hero (photo background + typewriter)
│   ├── HeroIllustrative.tsx    # A/B variant hero (?variant=b)
│   ├── AboutSection.tsx        # about section
│   ├── CTASection.tsx          # bottom CTA + WhatsApp button
│   ├── Header.tsx              # nav + language toggle
│   ├── Footer.tsx              # footer links
│   ├── TypewriterText.tsx      # cycling headline animation
│   ├── ScrollReveal.tsx        # scroll-triggered fade-in
│   ├── LanguageToggle.tsx      # ID/EN toggle
│   ├── FloatingIcons.tsx       # decorative animated icons in hero
│   ├── JsonLd.tsx              # structured data for SEO
│   └── ...                     # Character, PhoneMockup (unused/experimental)
│
├── i18n/
│   ├── messages/
│   │   ├── id.json             # ALL Indonesian copy
│   │   └── en.json             # ALL English copy
│   ├── config.ts               # locale list: ["id", "en"], defaultLocale: "id"
│   ├── routing.ts              # next-intl routing config
│   ├── request.ts              # next-intl server request config
│   └── navigation.ts           # typed Link/useRouter wrappers

public/images/
├── service-meta-transparent.png       # Meta service illustration
├── service-tiktok-transparent.png     # TikTok service illustration
├── service-google-transparent.png     # Google service illustration
├── service-marketplace-transparent.png # Marketplace service illustration
├── service-fooddelivery-transparent.png  ← MISSING — needs to be added
├── logo.png / logo-white.png
├── hero-bg.jpg
└── character-*.png/svg                # character illustrations
```

---

## Routing & Localisation

- Default locale is **Indonesian (`/id`)** — root `/` redirects to `/id`
- All routes are prefixed: `/id/...` and `/en/...`
- Copy lives entirely in `src/i18n/messages/id.json` and `en.json`
- The `useTranslations("services")` hook reads from the `"services"` key in those files
- Markdown-style bold (`**text**`) is supported inside copy via the `BoldText` component in `ServicesSection.tsx`

---

## Editing Copy

**All visible text is in the JSON files.** No component edits needed for copy changes.

### Structure of `services` key in i18n files

```json
"services": {
  "subtitle": "...",
  "title": "...",
  "showMore": "...",
  "showLess": "...",
  "budgetDisclaimer": "...",   ← shown under every budget badge
  "meta": {
    "title": "...",
    "description": "...",      ← 1-2 sentence hook (supports **bold**)
    "budget": "...",           ← budget badge text
    "detailHeading": "...",    ← heading in expanded section
    "detail": ["...", "..."]   ← array of paragraphs (supports **bold**)
  },
  "tiktok": { ... },
  "google": { ... },
  "fooddelivery": { ... },
  "marketplace": { ... }
}
```

### Budget numbers (current as of June 2026)
| Platform    | Badge value                          |
|-------------|--------------------------------------|
| Meta        | Rp 20.000/hari (depends on cities)   |
| TikTok      | Rp 200.000/hari per campaign         |
| Google      | Rp 50.000/hari per campaign          |
| Food Delivery | Rp 1.500.000/bulan per platform    |
| Marketplace | Rp 20.000/hari per platform          |

These are **platform ad spend minimums**, not Evodemy's service fee. A disclaimer is shown automatically under each badge.

---

## ServicesSection — How It Works

**File:** `src/components/ServicesSection.tsx`

### Adding a new service tab

1. Add an entry to the `services` array at the top of the file:
   ```tsx
   {
     key: "newservice" as const,
     imageSrc: "/images/service-newservice-transparent.png",
     accent: "#HEX",
     accentLight: "rgba(r,g,b,0.10)",
     accentMid: "rgba(r,g,b,0.25)",
     icon: (<svg .../>),
     label: "Tab Label",
   },
   ```
2. Add the corresponding copy block to both `id.json` and `en.json` under `"services"`.
3. Add the service illustration image to `public/images/`.

### Key behaviour
- Tabs auto-cycle every 5 seconds with a progress bar; pauses on hover or when detail is expanded
- "Selengkapnya / Learn more" toggles an expandable detail panel
- The service image is **sticky** while scrolling — repositions lower (`top-48`) when the detail panel is expanded
- Detail paragraphs support `**bold**` markdown via `BoldText`

### Current service order
Meta → TikTok → Google → GrabFood (Food Delivery) → Shopee (Marketplace)

---

## Pending / Known TODOs

- All service images are present and accounted for, including `service-fooddelivery-transparent.png`.
- The `HeroIllustrative` component and several `Character*` components are experimental and not in the default render path. They can be removed if not needed.
- `ServiceBlock.tsx` is an older component not currently used — safe to delete.

---

## SEO

- `src/app/robots.ts` — allows all crawlers, points to sitemap
- `src/app/sitemap.ts` — lists all locale-prefixed routes
- `src/components/JsonLd.tsx` — injects Organisation + WebSite structured data
- Meta tags (title, description, OG) are set per locale in `[locale]/layout.tsx`
- Canonical and hreflang alternates are configured in `generateMetadata`
- Base URL hardcoded as `https://evodemy.com` — update if domain changes

---

## Deployment

Designed for **Vercel** (zero-config Next.js deployment).

```bash
npm run build   # verify no type errors before pushing
```

Environment variables: none required for the current build (no CMS, no API keys in use).

---

## Brand & Design Tokens

| Token | Value |
|-------|-------|
| Primary colour | Purple `#5B21B6` (via Tailwind `text-primary`) |
| Dark text | `#1a1a2e` (via `text-dark`) |
| Body font | Inter (variable: `--font-inter`) |
| Heading font | Nunito (variable: `--font-nunito`) |
| Service accent — Meta | `#1877F2` |
| Service accent — TikTok | `#EE1D52` |
| Service accent — Google | `#F4B400` |
| Service accent — GrabFood | `#00B14F` |
| Service accent — Marketplace | `#EE4D2D` |

Global styles are in `src/app/globals.css`.

---

## About Evodemy (context for AI assistants)

- **What they do:** Manage paid advertising campaigns on Meta, TikTok, Google, GrabFood, GoFood, Shopee, and Tokopedia — for Indonesian entrepreneurs and SMBs
- **What they don't do:** Create content, manage social media organically, or run influencer campaigns
- **Budget figures shown on site = platform ad spend** (what the client pays Meta/TikTok/etc.), not Evodemy's service fee
- **Recommended client profile:** Businesses with ≥ Rp 300.000.000/month revenue
- **Based in:** Surabaya, Indonesia
- **Founded:** 2018 (advertising expertise since 2014)
- **Primary contact channel:** WhatsApp
