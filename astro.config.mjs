// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://author.stephennicholasjones.com",
  output: "static",
  trailingSlash: "ignore",
  i18n: {
    defaultLocale: "es",
    locales: ["es", "en"],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: "es",
        locales: {
          es: "es",
          en: "en",
        },
      },
    }),
  ],
  redirects: {
    "/about-me": "/en/about",
    "/contact-me": "/en/contact",
    "/media-information": "/en/media-kit",
    "/product/children-of-jambheria-book-1-the-procestian-war":
      "/en/books/children-of-jambheria-the-procestian-war",
    "/books": "/libros",
    "/books/children-of-jambheria-book-1-the-procestian-war":
      "/libros/children-of-jambheria-the-procestian-war",
    "/books/children-of-jambheria-the-procestian-war":
      "/libros/children-of-jambheria-the-procestian-war",
    "/books/children-of-jambheria-the-search-for-procestious":
      "/libros/children-of-jambheria-the-search-for-procestious",
    "/books/children-of-jambheria-the-dark-nebula":
      "/libros/children-of-jambheria-the-dark-nebula",
    "/books/children-of-jambheria-the-core":
      "/libros/children-of-jambheria-the-core",
  },
});
