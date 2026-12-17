/**
 * Data access layer. THE ONLY place that knows where content comes from.
 *
 * Server-only. Never import this file from a client component.
 */
import { z } from "zod";

import {
  causesSchema,
  eventsSchema,
  faqsSchema,
  gallerySchema,
  legalSchema,
  liveSchema,
  reportsSchema,
  siteSchema,
  statsSchema,
  teamSchema,
  testimonialsSchema,
  timingsSchema,
  trustBadgesSchema,
  type Cause,
  type Faq,
  type GalleryItem,
  type LegalKey,
  type LegalPage,
  type LiveData,
  type ReportItem,
  type Site,
  type Stat,
  type TeamMember,
  type TempleEvent,
  type Testimonial,
  type TimingsData,
  type TrustBadge,
  type UiStrings,
} from "./schema";
import { fillTemplate } from "./template";

function parse<T extends z.ZodType>(file: string, schema: T, data: unknown): z.output<T> {
  const result = schema.safeParse(data);
  if (!result.success) {
    throw new Error(`Invalid content in ${file}:\n${z.prettifyError(result.error)}`);
  }
  return result.data;
}

function once<T>(load: () => Promise<T>): () => Promise<T> {
  let cached: Promise<T> | undefined;
  return () => {
    cached ??= load().catch((error: unknown) => {
      cached = undefined;
      throw error;
    });
    return cached;
  };
}

const loadSite = once(async () =>
  parse("content/site.json", siteSchema, (await import("@content/site.json")).default),
);
const loadLegal = once(async () =>
  parse("content/legal.json", legalSchema, (await import("@content/legal.json")).default),
);
const loadCauses = once(async () =>
  parse("data/causes.json", causesSchema, (await import("@data/causes.json")).default),
);
const loadEvents = once(async () =>
  parse("data/events.json", eventsSchema, (await import("@data/events.json")).default),
);
const loadTimings = once(async () =>
  parse("data/timings.json", timingsSchema, (await import("@data/timings.json")).default),
);
const loadReports = once(async () =>
  parse("data/reports.json", reportsSchema, (await import("@data/reports.json")).default),
);
const loadLive = once(async () =>
  parse("data/live.json", liveSchema, (await import("@data/live.json")).default),
);
const loadTrustBadges = once(async () =>
  parse("data/trust-badges.json", trustBadgesSchema, (await import("@data/trust-badges.json")).default),
);
const loadTeam = once(async () =>
  parse("data/team.json", teamSchema, (await import("@data/team.json")).default),
);
const loadTestimonials = once(async () =>
  parse(
    "data/testimonials.json",
    testimonialsSchema,
    (await import("@data/testimonials.json")).default,
  ),
);
const loadFaqs = once(async () =>
  parse("data/faqs.json", faqsSchema, (await import("@data/faqs.json")).default),
);
const loadGallery = once(async () =>
  parse("data/gallery.json", gallerySchema, (await import("@data/gallery.json")).default),
);
const loadStats = once(async () =>
  parse("data/stats.json", statsSchema, (await import("@data/stats.json")).default),
);

export async function getSite(): Promise<Site> {
  return loadSite();
}

export async function getUi(): Promise<UiStrings> {
  return (await loadSite()).ui;
}

export async function getPage<K extends keyof Site["pages"]>(key: K): Promise<Site["pages"][K]> {
  return (await loadSite()).pages[key];
}

export async function getTemplateVars(): Promise<Record<string, string>> {
  const site = await loadSite();
  const a = site.contact.address;
  const address = [a.street, a.locality, `${a.city} ${a.postalCode}`, a.region, a.country]
    .filter(Boolean)
    .join(", ");
  return {
    url: site.url,
    year: String(new Date().getFullYear()),
    name: site.business.name,
    "business.name": site.business.name,
    "business.legalName": site.business.legalName,
    "contact.email": site.contact.email,
    "contact.phone": site.contact.phone,
    address,
    "compliance.jurisdiction": site.compliance.jurisdiction,
    "grievance.name": site.compliance.grievanceOfficer?.name ?? site.business.legalName,
    "grievance.email": site.compliance.grievanceOfficer?.email ?? site.contact.email,
  };
}

export async function getCauses(): Promise<Cause[]> {
  return loadCauses();
}

export async function getFeaturedCauses(): Promise<Cause[]> {
  return (await loadCauses()).filter((c) => c.featured);
}

export async function getCause(slug: string): Promise<Cause | undefined> {
  return (await loadCauses()).find((c) => c.slug === slug);
}

export async function getEvents(): Promise<TempleEvent[]> {
  return loadEvents();
}

export async function getFeaturedEvents(): Promise<TempleEvent[]> {
  return (await loadEvents()).filter((e) => e.featured);
}

export async function getEvent(slug: string): Promise<TempleEvent | undefined> {
  return (await loadEvents()).find((e) => e.slug === slug);
}

export async function getTimings(): Promise<TimingsData> {
  return loadTimings();
}

export async function getReports(): Promise<ReportItem[]> {
  return loadReports();
}

export async function getLive(): Promise<LiveData> {
  return loadLive();
}

export async function getTrustBadges(): Promise<TrustBadge[]> {
  return loadTrustBadges();
}

export async function getTeam(): Promise<TeamMember[]> {
  return loadTeam();
}

export async function getTestimonials(): Promise<Testimonial[]> {
  return loadTestimonials();
}

export async function getFaqs(): Promise<Faq[]> {
  return loadFaqs();
}

export async function getGallery(): Promise<GalleryItem[]> {
  return loadGallery();
}

export async function getStats(): Promise<Stat[]> {
  return loadStats();
}

function fillLegalPage(page: LegalPage, vars: Record<string, string>): LegalPage {
  const fill = (s: string) => fillTemplate(s, vars, `content/legal.json (${page.key})`);
  return {
    ...page,
    title: fill(page.title),
    description: fill(page.description),
    intro: page.intro.map(fill),
    sections: page.sections.map((section) => ({
      heading: fill(section.heading),
      paragraphs: section.paragraphs.map(fill),
      list: section.list.map(fill),
    })),
  };
}

export async function getLegalPages(): Promise<LegalPage[]> {
  const [site, legal, vars] = await Promise.all([loadSite(), loadLegal(), getTemplateVars()]);
  const enabled = site.compliance.legalPages;
  return legal.pages
    .filter((page) => enabled[page.key as LegalKey])
    .map((page) => fillLegalPage(page, vars));
}

export async function getLegalPage(slug: string): Promise<LegalPage | undefined> {
  return (await getLegalPages()).find((p) => p.slug === slug);
}
