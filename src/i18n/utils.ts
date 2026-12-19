import { getRelativeLocaleUrl } from "astro:i18n";
import { siteConfig, type Locale } from "../config/site";

export function isLocale(value: string | undefined): value is Locale {
  return value === "es" || value === "en";
}

export function resolveLocale(value: string | undefined): Locale {
  return isLocale(value) ? value : siteConfig.defaultLocale;
}

export function localePath(locale: Locale, path = ""): string {
  const normalized = path.replace(/^\/+|\/+$/g, "");
  return getRelativeLocaleUrl(locale, normalized);
}

export function stripLocalePrefix(pathname: string): string {
  const clean = pathname.replace(/\/+$/, "") || "/";
  if (clean === "/en") return "/";
  if (clean.startsWith("/en/")) return clean.slice(3) || "/";
  return clean;
}

export function switchLocalePath(pathname: string, target: Locale): string {
  const bare = stripLocalePrefix(pathname);
  if (bare === "/") return localePath(target);
  return localePath(target, bare);
}

export function htmlLang(locale: Locale): string {
  return locale === "es" ? "es" : "en";
}

export function ogLocale(locale: Locale): string {
  return locale === "es" ? "es_ES" : "en_US";
}
