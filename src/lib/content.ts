import { getCollection, type CollectionEntry } from "astro:content";
import type { Locale } from "../config/site";

export async function getBooks(locale: Locale): Promise<CollectionEntry<"books">[]> {
  const books = await getCollection("books", ({ data }) => data.locale === locale);
  return books.sort((a, b) => a.data.order - b.data.order);
}

export async function getBook(
  locale: Locale,
  slug: string,
): Promise<CollectionEntry<"books"> | undefined> {
  const books = await getBooks(locale);
  return books.find((book) => book.data.routeSlug === slug);
}

export async function getFeaturedBook(
  locale: Locale,
): Promise<CollectionEntry<"books"> | undefined> {
  const books = await getBooks(locale);
  return books.find((book) => book.data.featured) ?? books[0];
}

export async function getCharacters(
  locale: Locale,
): Promise<CollectionEntry<"characters">[]> {
  const characters = await getCollection(
    "characters",
    ({ data }) => data.locale === locale,
  );
  return characters.sort((a, b) => a.data.order - b.data.order);
}

export function paragraphs(text: string | undefined): string[] {
  if (!text) return [];
  return text
    .split(/\n\s*\n/)
    .map((part) => part.trim())
    .filter(Boolean);
}
