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

## Contact form

Set `contact.formActionUrl` in `src/config/site.ts` to a Formspree or Web3Forms endpoint before going live. The current value is a placeholder, so the form stays visible but does not post to a dead third-party URL. The form includes a honeypot field and HTML validation. No mailbox is hardcoded.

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
