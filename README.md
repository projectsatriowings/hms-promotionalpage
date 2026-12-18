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
2. Plan limits (beds/users/branches), support hours, Privacy/Terms pages and final domain
   were not supplied, so none are claimed on the site.

## Enquiry form email (Book a Demo)

The demo form posts to `app/api/enquiry/route.ts`, which emails the sales inbox
through your mail provider's SMTP. Credentials are read from environment
variables only — never hardcode a password in code.

Create a file named `.env.local` in the project root (see `.env.example`) and
use the block for your provider:

```bash
# Gmail / Google Workspace
SMTP_HOST=smtp.gmail.com
SMTP_PORT=465
SMTP_SECURE=true
SMTP_USER=sales@atriowings.in
SMTP_APP_PASSWORD=<app password>
ENQUIRY_TO_EMAIL=sales@atriowings.in
```

```bash
# Zoho Mail
SMTP_HOST=smtp.zoho.in
SMTP_PORT=465
SMTP_SECURE=true
SMTP_USER=sales@atriowings.in
SMTP_APP_PASSWORD=<app password>
ENQUIRY_TO_EMAIL=sales@atriowings.in
```

```bash
# Outlook / Microsoft 365
SMTP_HOST=smtp.office365.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=sales@atriowings.in
SMTP_APP_PASSWORD=<app password>
ENQUIRY_TO_EMAIL=sales@atriowings.in
```

```bash
# cPanel / hosting mail
SMTP_HOST=mail.atriowings.in
SMTP_PORT=465
SMTP_SECURE=true
SMTP_USER=sales@atriowings.in
SMTP_APP_PASSWORD=<mailbox password>
ENQUIRY_TO_EMAIL=sales@atriowings.in
```

Defaults if omitted: `SMTP_HOST=smtp.gmail.com`, `SMTP_PORT=465`,
`SMTP_SECURE=true` on port 465 (false otherwise). `SMTP_PASSWORD` works as an
alias for `SMTP_APP_PASSWORD`; optional `SMTP_FROM` defaults to `SMTP_USER`.
If sending fails, the server terminal logs the SMTP error code (never the
password) to help debugging.

Then restart the dev server (`npm run dev`) — or redeploy in production, setting
the same variables in your host's environment settings.

⚠️ **Never commit or ZIP `.env.local`.** It is already covered by `.gitignore`
(`.env*.local`). Without these variables the site still runs; the API simply
returns `503 Email not configured` and the form shows the sales email instead.

Contact details on the site: sales@atriowings.in · +91 88259 48859 ·
No. 1, Gurudev Complex, 57th St, Venkatraman Nagar, Korattur, Chennai, Tamil Nadu 600 080
(edit in `lib/site-config.ts`).

## Project structure

```
app/            layout, Home page, Pricing page, global styles, api/enquiry (form email)
components/     Nav, Footer, Logo, Hero, HomeSections, Screens, Faq, DemoForm, PricingClient, ui
lib/            site-config.ts (prices + contact)
public/         hero image, logo, screens/ (10 real product screenshots, sample data)
```

Screenshots show a demo hospital with sample patient data. Do not replace them with
screenshots containing real patient phone numbers, emails, dates of birth or identifiers.
