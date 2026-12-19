export const locales = ["es", "en"] as const;
export type Locale = (typeof locales)[number];

export const siteConfig = {
  name: "Stephen N. Jones",
  shortName: "S. N. Jones",
  url: "https://www.stephennjones.com",
  defaultLocale: "es" as Locale,
  locales,
  author: {
    name: "Stephen N. Jones",
    legalName: "Stephen Nicholas Jones",
    birthYear: 1988,
    birthPlace: "Swansea, Wales",
    photo: "/assets/author/stephen-n-jones-author-bio.jpg",
    signature: "/assets/author/stephen-n-jones-signature.jpg",
  },
  assets: {
    logoWhite: "/assets/logos/logo-white2x.png",
    logoWhite1x: "/assets/logos/logo-white.png",
    logoBlack: "/assets/logos/logo-black2x.png",
    favicon: "/favicon.png",
    ogImage: "/assets/logos/seo-media-Image.jpg",
    seoLogo: "/assets/logos/seo-logo.jpg",
    hero: "/assets/backgrounds/home-header.jpg",
    bookCover:
      "/assets/book/children-of-jambheria-the-procestian-war-book-cover.jpg",
    bookCoverSmall:
      "/assets/book/children-of-jambheria-the-procestian-war-book-cover-small.jpg",
    bookIntro: "/assets/backgrounds/book-intro-background.jpg",
    bookExcerpt: "/assets/backgrounds/book-excerpt-background.jpg",
    mediaKitPdf: "/assets/media-kit/children-of-jambheria-media-kit.pdf",
  },
  social: [
    {
      id: "facebook",
      label: "Facebook",
      href: "https://www.facebook.com/childrenofjambheria/",
    },
    {
      id: "x",
      label: "X / Twitter",
      href: "https://twitter.com/ChildofJambheri",
    },
    {
      id: "instagram",
      label: "Instagram",
      href: "https://www.instagram.com/children_of_jambheria",
    },
    {
      id: "goodreads",
      label: "Goodreads",
      href: "https://www.goodreads.com/author/show/16883403.Stephen_Nicholas_Jones",
    },
  ],
  retailers: {
    amazon: "https://www.amazon.com/dp/B072LJVJ94",
    smashwords: "https://www.smashwords.com/books/view/727285",
  },
  /**
   * Contact form endpoint. Replace the placeholder with a Formspree or
   * Web3Forms URL before going live. The static site posts directly to this
   * address; no mailbox is hardcoded.
   *
   * Examples:
   *   https://formspree.io/f/your-form-id
   *   https://api.web3forms.com/submit
   */
  contact: {
    formActionUrl: "https://formspree.io/f/placeholder",
    honeypotField: "company_website",
  },
  /**
   * Optional Mailchimp newsletter. Hidden unless `enabled` is true and
   * `formActionUrl` is a real Mailchimp form action. No API keys are stored.
   */
  newsletter: {
    enabled: false,
    formActionUrl: "",
  },
  /**
   * Angels Fortune publisher badge (Barcelona).
   * Drop the official logo at `public/assets/publisher/angels-fortune-logo.svg`
   * (or `.png`) and, if the filename changes, update `logoPath` below.
   * Leave `logoPath` pointing at the placeholder until the official file is ready.
   */
  publisher: {
    name: "Angels Fortune",
    location: "Barcelona",
    logoPath: "/assets/publisher/angels-fortune-logo.svg",
    url: "",
  },
  artCredit: {
    name: "Jose Gabriel",
    url: "https://artofjosegabriel.com/",
  },
} as const;

export type SiteConfig = typeof siteConfig;
