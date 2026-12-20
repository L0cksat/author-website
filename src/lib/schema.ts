import { siteConfig, type Locale } from "../config/site";
import { booksPath, localePath } from "../i18n/utils";

export function personSchema(locale: Locale): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.author.legalName,
    alternateName: siteConfig.author.name,
    url: new URL(localePath(locale), siteConfig.url).href,
    image: new URL(siteConfig.author.photo, siteConfig.url).href,
    jobTitle: locale === "es" ? "Autor de ciencia ficción" : "Science Fiction Author",
    birthDate: String(siteConfig.author.birthYear),
    nationality: "British",
    sameAs: siteConfig.social.map((item) => item.href),
  };
}

export function bookSchema(
  locale: Locale,
  book: {
    title: string;
    blurb: string;
    cover?: string;
    routeSlug: string;
    retailers: { name: string; url: string }[];
  },
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Book",
    name: book.title,
    author: {
      "@type": "Person",
      name: siteConfig.author.legalName,
    },
    description: book.blurb.replace(/\s+/g, " ").trim(),
    image: book.cover ? new URL(book.cover, siteConfig.url).href : undefined,
    url: new URL(localePath(locale, booksPath(locale, book.routeSlug)), siteConfig.url).href,
    inLanguage: locale,
    bookFormat: "https://schema.org/Paperback",
    publisher: {
      "@type": "Organization",
      name: siteConfig.publisher.name,
      address: siteConfig.publisher.location,
    },
    workExample: book.retailers.map((retailer) => ({
      "@type": "Book",
      bookFormat: "https://schema.org/EBook",
      potentialAction: {
        "@type": "ReadAction",
        target: retailer.url,
      },
    })),
  };
}
