# Atriowings HMS — Hospital Management Software Website

Home + Pricing marketing website matching the approved preview
(dark/light green `#005954` palette, Enterprise HMS logo).

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000 (pricing: http://localhost:3000/pricing).

## Enquiry email (Book a Demo form)

The form posts to `app/api/enquiry/route.ts`, which emails
`sales@atriowings.in` through Hostinger SMTP and sets Reply-To to the
visitor's email when they give one.

1. Copy `.env.example` to `.env.local`.
2. Put the mailbox app password in `.env.local` as `SMTP_APP_PASSWORD`
   (`SMTP_PASS` also works). Host must be `smtp.hostinger.com`, port 465.
3. Restart `npm run dev` after changing `.env.local`.

Never commit or ZIP `.env.local`, and never share the password in chat.
Without the password the form shows an error message with an
"Open Email" fallback instead of crashing.

## Replace an existing copy (keep your GitHub history + password)

Your local folder already has `.git` and `.env.local` — keep both:

1. Stop the dev server (Ctrl+C).
2. Copy `.env.local` somewhere safe as a backup.
3. Extract this ZIP **over** your existing project folder and allow
   overwrite. Do not delete the folder first, so `.git` stays.
   (If Windows asks, replace files in the destination.)
4. Confirm `.env.local` is still there; if not, copy your backup back.
5. Run `npm install`, then `npm run dev`.
6. Check the site, then `git status` — `.env.local` must NOT appear
   in the list. Only then commit and push.

## Where things live

- `components/preview-content.ts` — page HTML + behaviour (approved preview)
- `app/preview.css` — all styles
- `app/api/enquiry/route.ts` — demo enquiry email
- `public/` — hero image, 3 hospital photos, 10 product screens
