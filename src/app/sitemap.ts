import type { MetadataRoute } from "next";

import { getCauses, getEvents, getLegalPages, getSite } from "@/lib/data";
import { causePath, eventPath, STATIC_ROUTES } from "@/lib/routes";

export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [site, causes, events, legalPages] = await Promise.all([
    getSite(),
    getCauses(),
    getEvents(),
    getLegalPages(),
  ]);
  const base = site.url;
  const routes = [
    ...STATIC_ROUTES,
    ...causes.map((c) => causePath(c.slug)),
    ...events.map((e) => eventPath(e.slug)),
    ...legalPages.map((p) => `/legal/${p.slug}`),
  ];

  return routes.map((route) => ({
    url: `${base}${route === "/" ? "" : route}`,
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : 0.7,
  }));
}
