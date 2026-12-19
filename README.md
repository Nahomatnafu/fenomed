# FenoMed website

Next.js site for FenoMed Medical Equipment Importer, modeled on labtracemedicals.com.

## Layout

- `assets/logo/` – FenoMed logo set (SVG masters, PNG exports, favicon, social share image)
- `assets/pictures/` – photos from the original site (`slide/`, `products/`, `gallery/`); `original-labtrace/` keeps the old brand files for reference
- `src/content/site.ts` – all page text, phone, emails, address, map pin and image list
- `src/components/` – page sections
- `src/app/` – routes: `/`, `/api/contact`, `/api/newsletter`

## Develop

```bash
npm install
npm run dev
```

## Contact form and newsletter email

Both forms send email through [Resend](https://resend.com). Until these environment variables are set (in Vercel → Project → Settings → Environment Variables), the forms tell visitors to call or email instead:

| Variable | Example |
| --- | --- |
| `RESEND_API_KEY` | `re_...` |
| `CONTACT_TO_EMAIL` | `info@fenomed.com` (comma-separate for several) |
| `CONTACT_FROM_EMAIL` | `FenoMed Website <website@fenomed.com>` (needs a verified domain in Resend) |
