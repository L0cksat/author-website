// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://www.stephennjones.com",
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
    "/books/children-of-jambheria-book-1-the-procestian-war":
      "/books/children-of-jambheria-the-procestian-war",
  },
});
