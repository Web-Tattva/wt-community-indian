/**
 * pnpm validate
 *
 * Validates content/*.json and data/*.json against the zod schemas in src/lib/schema.ts,
 * then runs cross-file checks. Exits with code 1 on any error.
 */
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

import { z } from "zod";

import { causePath, eventPath, STATIC_ROUTES } from "../src/lib/routes";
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
  type ImageData,
} from "../src/lib/schema";
import { fillTemplate } from "../src/lib/template";

const root = process.cwd();
const errors: string[] = [];
const warnings: string[] = [];

function load<T extends z.ZodType>(file: string, schema: T): z.output<T> | undefined {
  const path = join(root, file);
  if (!existsSync(path)) {
    errors.push(`${file}: file is missing`);
    return undefined;
  }
  let json: unknown;
  try {
    json = JSON.parse(readFileSync(path, "utf8"));
  } catch (error) {
    errors.push(`${file}: invalid JSON: ${(error as Error).message}`);
    return undefined;
  }
  const result = schema.safeParse(json);
  if (!result.success) {
    errors.push(`${file}:\n${z.prettifyError(result.error)}`);
    return undefined;
  }
  return result.data;
}

const site = load("content/site.json", siteSchema);
const legal = load("content/legal.json", legalSchema);
const causes = load("data/causes.json", causesSchema);
const events = load("data/events.json", eventsSchema);
const timings = load("data/timings.json", timingsSchema);
const reports = load("data/reports.json", reportsSchema);
const live = load("data/live.json", liveSchema);
const trustBadges = load("data/trust-badges.json", trustBadgesSchema);
const team = load("data/team.json", teamSchema);
const testimonials = load("data/testimonials.json", testimonialsSchema);
const faqs = load("data/faqs.json", faqsSchema);
const gallery = load("data/gallery.json", gallerySchema);
const stats = load("data/stats.json", statsSchema);

function duplicates(values: string[]): string[] {
  return [...new Set(values.filter((v, i) => values.indexOf(v) !== i))];
}

function checkImage(file: string, image: ImageData | undefined) {
  if (!image || !image.src.startsWith("/")) return;
  if (!existsSync(join(root, "public", image.src))) {
    errors.push(`${file}: image not found in /public: ${image.src}`);
  }
}

if (
  site &&
  legal &&
  causes &&
  events &&
  timings &&
  reports &&
  live &&
  trustBadges &&
  team &&
  testimonials &&
  faqs &&
  gallery &&
  stats
) {
  const liveMode = !site.demoBadge.enabled;

  for (const s of duplicates(causes.map((c) => c.slug))) {
    errors.push(`data/causes.json: duplicate slug "${s}"`);
  }
  for (const s of duplicates(events.map((e) => e.slug))) {
    errors.push(`data/events.json: duplicate slug "${s}"`);
  }
  for (const id of duplicates(reports.map((r) => r.id))) {
    errors.push(`data/reports.json: duplicate id "${id}"`);
  }
  for (const s of duplicates(legal.pages.map((p) => p.slug))) {
    errors.push(`content/legal.json: duplicate slug "${s}"`);
  }
  for (const q of duplicates(faqs.map((f) => f.question))) {
    errors.push(`data/faqs.json: duplicate question "${q}"`);
  }

  if (!events.some((e) => e.slug === site.pages.home.countdown.eventSlug)) {
    errors.push(
      `content/site.json: pages.home.countdown.eventSlug "${site.pages.home.countdown.eventSlug}" not found in data/events.json`,
    );
  }

  // Image files exist
  checkImage("content/site.json (logo)", site.business.logo);
  checkImage("content/site.json (hero)", site.pages.home.hero.image);
  checkImage("content/site.json (about.story)", site.pages.about.story.image);
  checkImage("data/live.json (poster)", live.poster);
  causes.forEach((c) => checkImage(`data/causes.json (${c.slug})`, c.image));
  events.forEach((e) => checkImage(`data/events.json (${e.slug})`, e.image));
  team.forEach((m) => checkImage(`data/team.json (${m.name})`, m.image));
  gallery.forEach((g) => checkImage(`data/gallery.json (${g.src})`, g));

  // Internal links resolve
  const validPaths = new Set<string>([
    ...STATIC_ROUTES,
    ...causes.map((c) => causePath(c.slug)),
    ...events.map((e) => eventPath(e.slug)),
    ...legal.pages.map((p) => `/legal/${p.slug}`),
  ]);

  const linksToCheck = [
    ...site.nav.main,
    site.nav.cta,
    ...site.footer.columns.flatMap((c) => c.links),
    site.pages.home.hero.primaryCta,
    ...(site.pages.home.hero.secondaryCta ? [site.pages.home.hero.secondaryCta] : []),
    site.pages.home.hero.aartiCardLink,
    site.blocks.volunteerCta.primary,
    ...(site.blocks.volunteerCta.secondary ? [site.blocks.volunteerCta.secondary] : []),
    site.blocks.cta.primary,
    ...(site.blocks.cta.secondary ? [site.blocks.cta.secondary] : []),
  ];

  for (const link of linksToCheck) {
    if (link.href.startsWith("/")) {
      const pathOnly = link.href.split("?")[0]?.split("#")[0] ?? link.href;
      if (!validPaths.has(pathOnly)) {
        errors.push(`content/site.json: broken internal link "${link.href}" (${link.label})`);
      }
    }
  }

  // Template placeholders
  const vars: Record<string, string> = {
    url: site.url,
    year: "2026",
    name: site.business.name,
    "business.name": site.business.name,
    "business.legalName": site.business.legalName,
    "contact.email": site.contact.email,
    "contact.phone": site.contact.phone,
    address: site.contact.address.city,
    "compliance.jurisdiction": site.compliance.jurisdiction,
    "grievance.name": site.compliance.grievanceOfficer?.name ?? site.business.legalName,
    "grievance.email": site.compliance.grievanceOfficer?.email ?? site.contact.email,
  };
  for (const p of legal.pages) {
    try {
      fillTemplate(p.title, vars, `content/legal.json (${p.key})`);
      p.intro.forEach((t) => fillTemplate(t, vars, `content/legal.json (${p.key})`));
      p.sections.forEach((s) => {
        s.paragraphs.forEach((t) => fillTemplate(t, vars, `content/legal.json (${p.key})`));
        s.list.forEach((t) => fillTemplate(t, vars, `content/legal.json (${p.key})`));
      });
    } catch (e) {
      errors.push((e as Error).message);
    }
  }

  if (liveMode) {
    if (site.seo.noindex) warnings.push("Live mode: seo.noindex is true");
    if (site.url.includes("example.")) errors.push("Live mode: site.url is still an example domain");
    if (testimonials.some((t) => t.sample)) errors.push("Live mode: sample testimonials remain");
    if (team.some((t) => t.sample)) errors.push("Live mode: sample team members remain");
    if (stats.some((s) => s.sample)) errors.push("Live mode: sample stats remain");
  }
}

for (const w of warnings) console.warn(`WARN: ${w}`);
for (const e of errors) console.error(`ERROR: ${e}`);

if (errors.length > 0) {
  console.error(`\nValidation failed with ${errors.length} error(s).`);
  process.exit(1);
}
console.log("Content validation passed.");
