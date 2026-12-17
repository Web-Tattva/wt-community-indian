/**
 * Static (non-dynamic) routes of the site. Used by the sitemap and by `pnpm validate`
 * to check that nav/footer links point at real pages.
 */
export const STATIC_ROUTES = [
  "/",
  "/about",
  "/causes",
  "/donate",
  "/events",
  "/timings",
  "/gallery",
  "/live",
  "/volunteer",
  "/reports",
  "/faq",
  "/contact",
] as const;

export function causePath(slug: string): string {
  return `/causes/${slug}`;
}

export function eventPath(slug: string): string {
  return `/events/${slug}`;
}

export const EMPTY_STATIC_PARAM = "__empty";

export function slugParams(slugs: string[]): { slug: string }[] {
  return slugs.length > 0 ? slugs.map((slug) => ({ slug })) : [{ slug: EMPTY_STATIC_PARAM }];
}
