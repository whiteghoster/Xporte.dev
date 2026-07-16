import "server-only";

/**
 * Builds an Unsplash image URL.
 *
 * By default this just formats one of the curated, known-good photo IDs
 * already baked into lib/data/*.ts (fast, free, no API key, no risk of an
 * unrelated/inappropriate image being pulled in at build time).
 *
 * If UNSPLASH_ACCESS_KEY is set (server-only env var — never exposed to the
 * browser), `searchUnsplash()` can optionally look up a fresh photo by
 * keyword, e.g. for a rotating hero image. The access key never leaves the
 * server: this file has no "use client" and imports "server-only", so any
 * accidental client import fails the build rather than leaking the key.
 */

export function unsplashUrl(photoId: string, width = 900): string {
  return `https://images.unsplash.com/photo-${photoId}?q=80&w=${width}&auto=format&fit=crop`;
}

interface UnsplashPhoto {
  url: string;
  alt: string;
  credit: { name: string; profileUrl: string };
}

export async function searchUnsplash(query: string): Promise<UnsplashPhoto | null> {
  const key = process.env.UNSPLASH_ACCESS_KEY;
  if (!key) return null;

  try {
    const res = await fetch(
      `https://api.unsplash.com/search/photos?query=${encodeURIComponent(query)}&per_page=1&orientation=landscape`,
      {
        headers: { Authorization: `Client-ID ${key}` },
        next: { revalidate: 60 * 60 * 24 }, // cache for a day
      }
    );
    if (!res.ok) return null;
    const data = await res.json();
    const photo = data?.results?.[0];
    if (!photo) return null;
    return {
      url: `${photo.urls.raw}&q=80&w=1200&auto=format&fit=crop`,
      alt: photo.alt_description ?? query,
      credit: { name: photo.user.name, profileUrl: photo.user.links.html },
    };
  } catch {
    // Network/API failure should never break page rendering — fall back
    // to the static curated images used everywhere else in the app.
    return null;
  }
}
