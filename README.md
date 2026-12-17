# Atriowings HMS — Marketing Website

Premium marketing website for **Atriowings HMS** enterprise hospital management software.
Two pages only: **Home** (`/`) and **Pricing** (`/pricing`). No login page, no functional dashboard.

Stack: Next.js (App Router) · TypeScript · Tailwind CSS · Framer Motion · Lucide React

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Production build

```bash
npm run build
npm start
```

## Where to edit

| What | File |
| --- | --- |
| **Prices, plans, comparison table** | `lib/site-config.ts` (search `EDIT HERE`) |
| **Contact email / phone / address** | `lib/site-config.ts` → `siteConfig` |
| **Brand palette** | `tailwind.config.ts` (and CSS vars in `app/globals.css`) |
| **Screenshots** | `public/screens/` (10 light-theme screens, demo hospital / sample data) |
| **Hero 3D hospital image** | `public/hero-hospital.webp` |
| **Logo** | `components/Logo.tsx` (animated ECG SVG); source icon in `public/atriowings-hms-logo.png` |
| **Home content / modules / journey** | `components/HomeSections.tsx` |
| **Screen captions & filters** | `components/Screens.tsx` |
| **FAQ** | `components/Faq.tsx` |
| **SEO metadata** | `app/layout.tsx`, `app/pricing/page.tsx` |

## Exact brand palette

Primary `#005954` · Hover `#338b85` · Bright Aqua `#5dc1b9` · Soft Mint `#d5ffff` ·
Ice `#EBF9F8` · Canvas `#F4FBFB` · White `#FFFFFF` · Border `#CBE7E4` ·
Ink `#0A2524` · Muted `#3D615E` · Success `#059669` · Amber `#D97706` · Red `#DC2626`

## Placeholders to replace before launch

1. **Prices** in `lib/site-config.ts` are editable placeholders, not final pricing.
2. **Contact email** `hello@example.com`, phone and address in `siteConfig`.
3. **Demo form** has no backend yet: it validates, shows a success summary, and offers
   copy-to-clipboard plus a `mailto:` link to `siteConfig.demoEmail`. Connect your CRM/API in
   `components/DemoForm.tsx` when ready.
4. Plan limits (beds/users/branches), support hours, Privacy/Terms pages and final domain
   were not supplied, so none are claimed on the site.

## Project structure

```
app/            layout, Home page, Pricing page, global styles
components/     Nav, Footer, Logo, Hero, HomeSections, Screens, Faq, DemoForm, PricingClient, ui
lib/            site-config.ts (prices + contact)
public/         hero image, logo, screens/ (10 real product screenshots, sample data)
```

Screenshots show a demo hospital with sample patient data. Do not replace them with
screenshots containing real patient phone numbers, emails, dates of birth or identifiers.
