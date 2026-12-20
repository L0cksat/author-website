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
    ogImage: "/assets/book/panico-estelar-cover.jpg",
    seoLogo: "/assets/logos/seo-logo.jpg",
    hero: "/assets/backgrounds/home-header.jpg",
    bookCover: "/assets/book/panico-estelar-cover.jpg",
    bookCoverSmall: "/assets/book/panico-estelar-cover.jpg",
    bookIntro: "/assets/backgrounds/book-intro-background.jpg",
    bookExcerpt: "/assets/backgrounds/book-excerpt-background.jpg",
    mediaKitPdf: "/assets/media-kit/panico-estelar-angels-fortune-media-kit.pdf",
    mediaKitDownloadName: "Panico-Estelar-Angels-Fortune-Media-Kit.pdf",
  },
  social: [
    {
      id: "facebook",
      label: "Facebook",
      href: "https://www.facebook.com/childrenofjambheria/",
    },
    {
      id: "x",
      label: "@StellarPanik",
      href: "https://x.com/StellarPanik",
    },
    {
      id: "instagram",
      label: "Instagram",
      href: "https://www.instagram.com/stephennjonesauthor/",
    },
    {
      id: "goodreads",
      label: "Goodreads",
      href: "https://www.goodreads.com/author/show/16883403.Stephen_Nicholas_Jones",
    },
  ],
  retailers: {
    amazon:
      "https://www.amazon.es/P%C3%A1nico-estelar-Los-ni%C3%B1os-Jambheria/dp/8412921089",
  },
  purchaseUrl: "https://www.angelsfortuneditions.com/libro/panico-estelar_189522/",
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
   * Angels Fortune publisher badge.
   * Official logo: `public/assets/publisher/angels-fortune-logo.png`
   */
  publisher: {
    name: "Grupo Editorial Angels Fortune",
    location: "Barcelona",
    logoPath: "/assets/publisher/angels-fortune-logo.png",
    url: "https://www.angelsfortuneditions.com/",
  },
  artCredit: {
    name: "Jose Gabriel",
    url: "https://artofjosegabriel.jimdoweb.com/",
    logoPath: "/assets/credits/jose-gabriel-logo.png",
  },
  coverCredit: "Cover art by Adrián Garre",
} as const;

export type SiteConfig = typeof siteConfig;
