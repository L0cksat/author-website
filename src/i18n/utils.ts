import { getRelativeLocaleUrl } from "astro:i18n";
import { siteConfig, type Locale } from "../config/site";

export function isLocale(value: string | undefined): value is Locale {
  return value === "es" || value === "en";
}

export function resolveLocale(value: string | undefined): Locale {
  return isLocale(value) ? value : siteConfig.defaultLocale;
}

export function booksSegment(locale: Locale): string {
  return locale === "es" ? "libros" : "books";
}

export function booksPath(locale: Locale, slug = ""): string {
  const segment = booksSegment(locale);
  return slug ? `${segment}/${slug}` : segment;
}

export function localePath(locale: Locale, path = ""): string {
  const normalized = path.replace(/^\/+|\/+$/g, "");
  return getRelativeLocaleUrl(locale, normalized);
}

export function mapBooksPath(barePath: string, target: Locale): string {
  const clean = barePath.replace(/\/+$/, "") || "/";
  if (clean === "/books" || clean === "/libros") {
    return `/${booksSegment(target)}`;
  }
  if (clean.startsWith("/books/")) {
    return `/${booksSegment(target)}/${clean.slice("/books/".length)}`;
  }
  if (clean.startsWith("/libros/")) {
    return `/${booksSegment(target)}/${clean.slice("/libros/".length)}`;
  }
  return clean;
}

export function stripLocalePrefix(pathname: string): string {
  const clean = pathname.replace(/\/+$/, "") || "/";
  if (clean === "/en") return "/";
  if (clean.startsWith("/en/")) return clean.slice(3) || "/";
  return clean;
}

export function switchLocalePath(pathname: string, target: Locale): string {
  const bare = mapBooksPath(stripLocalePrefix(pathname), target);
  if (bare === "/") return localePath(target);
  return localePath(target, bare);
}

export function htmlLang(locale: Locale): string {
  return locale === "es" ? "es" : "en";
}

export function ogLocale(locale: Locale): string {
  return locale === "es" ? "es_ES" : "en_US";
}
