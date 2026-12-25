# Stephen N. Jones — author website

Bilingual Astro site for science-fiction author **Stephen N. Jones** and the *Children of Jambheria* series.

Spanish is the default language (`/`). English lives under `/en/`. The Spanish books index is `/libros`; the English books index is `/en/books`. The header `ES | EN` switcher keeps the visitor on the matching page.

## Run locally

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run preview
```

## Content

- Original English copy lives in the English routes and content collections.
- Spanish pages use a literary translation of that copy.
- Books: `src/content/books/{es,en}/`
- Characters: `src/content/characters/{es,en}/`
- Site settings: `src/config/site.ts`

## Analytics and cookie consent

Optional Google Analytics 4 is controlled by the public environment variable `PUBLIC_GA_MEASUREMENT_ID`.

1. Copy `.env.example` to `.env`.
2. Paste the GA4 Measurement ID from the Google Analytics app or from [analytics.google.com](https://analytics.google.com/) (`Admin` → `Data streams` → your web stream). The ID looks like `G-XXXXXXXXXX`.
3. Rebuild the site. Astro inlines `PUBLIC_*` values at build time.

```bash
cp .env.example .env
# edit .env and set PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX
npm run build
```

If the variable is empty or unset, the site builds normally, does not load `gtag.js`, and does not show the consent banner. Visitors are not asked to accept analytics cookies that are not in use.

When a valid ID is present:

- Consent Mode v2 starts with analytics and advertising storage denied.
- The bilingual banner appears until the visitor chooses Accept or Reject.
- `gtag.js` loads only after Accept.
- The footer **Configuración de cookies** / **Cookie settings** control reopens the banner so consent can be withdrawn.

For GitHub Actions production deploys, add a repository **variable** (preferred) or **secret** named `PUBLIC_GA_MEASUREMENT_ID` with the real `G-...` value. The deploy workflow reads that value at build time. Do not commit a real `.env` file.

## Contact form

The contact form opens the visitor's mail client with a message addressed to `contact.email` in `src/config/site.ts` (`nicky@stephennicholasjones.com`). Subject and body are URL-encoded. The form includes a honeypot field and HTML validation.

## Newsletter

The Mailchimp block stays hidden while:

```ts
newsletter: { enabled: false, formActionUrl: "" }
```

To show it, set `enabled: true` and paste the Mailchimp form action URL. No API keys are stored in the repo.

## Publisher logo

The footer includes an Angels Fortune (Barcelona) badge. The placeholder emblem is:

`public/assets/publisher/angels-fortune-logo.png`

The official Grupo Editorial Angels Fortune logo is already in place. To swap it later, replace that file or update `publisher.logoPath` in `src/config/site.ts`.

## Old WordPress URLs

- `/about-me` → `/en/about`
- `/contact-me` → `/en/contact`
- `/media-information` → `/en/media-kit`
- `/product/children-of-jambheria-book-1-the-procestian-war` → `/en/books/children-of-jambheria-the-procestian-war`
