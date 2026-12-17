/**
 * Section registry: lets site.json reorder sections per page.
 *
 * SectionList alternates the background tone ("default" / "surface") by position,
 * so any section order in site.json looks balanced.
 */
import { Fragment, type ReactNode } from "react";

import {
  getCauses,
  getEvents,
  getFaqs,
  getFeaturedCauses,
  getFeaturedEvents,
  getGallery,
  getLive,
  getSite,
  getStats,
  getTeam,
  getTestimonials,
  getTimings,
  getTrustBadges,
} from "@/lib/data";
import type { SharedSectionKey } from "@/lib/schema";

import { CausesSection } from "./causes-section";
import { CtaSection } from "./cta-section";
import { EventsSection } from "./events-section";
import { FaqSection } from "./faq-section";
import { GallerySection } from "./gallery-section";
import { LiveSection } from "./live-section";
import { RangoliDivider } from "./rangoli-divider";
import { StatsSection } from "./stats-section";
import { TeamSection } from "./team-section";
import { TestimonialsSection } from "./testimonials-section";
import { TimingsSection } from "./timings-section";
import { TrustBadgesSection } from "./trust-badges-section";
import type { SectionTone } from "./types";
import { VolunteerCtaSection } from "./volunteer-cta-section";

export type SectionContext = { tone: SectionTone; id: string };
export type SectionRender = (ctx: SectionContext) => ReactNode;

export function SectionList<K extends string>({
  order,
  sections,
}: {
  order: readonly K[];
  sections: Record<K, SectionRender>;
}) {
  return (
    <>
      {order.map((key, i) => (
        <Fragment key={key}>
          {sections[key]({ tone: i % 2 === 1 ? "surface" : "default", id: `section-${key}` })}
        </Fragment>
      ))}
    </>
  );
}

type SharedOptions = {
  allCauses?: boolean;
  allEvents?: boolean;
};

export async function sharedSections(
  options: SharedOptions = {},
): Promise<Record<SharedSectionKey, SectionRender>> {
  const [
    site,
    allCauses,
    featuredCauses,
    allEvents,
    featuredEvents,
    timings,
    live,
    badges,
    stats,
    gallery,
    reviews,
    team,
    faqs,
  ] = await Promise.all([
    getSite(),
    getCauses(),
    getFeaturedCauses(),
    getEvents(),
    getFeaturedEvents(),
    getTimings(),
    getLive(),
    getTrustBadges(),
    getStats(),
    getGallery(),
    getTestimonials(),
    getTeam(),
    getFaqs(),
  ]);

  const { ui, blocks } = site;
  const shownCauses = options.allCauses
    ? allCauses
    : featuredCauses.length > 0
      ? featuredCauses
      : allCauses;
  const shownEvents = options.allEvents
    ? allEvents
    : featuredEvents.length > 0
      ? featuredEvents
      : allEvents;

  return {
    rangoli: (ctx) => <RangoliDivider {...ctx} />,
    trustBadges: (ctx) => (
      <TrustBadgesSection {...ctx} copy={blocks.trustBadges} badges={badges} />
    ),
    causes: (ctx) => (
      <CausesSection
        {...ctx}
        copy={blocks.causes}
        causes={shownCauses}
        causeCopy={ui.causes}
        learnMoreLabel={ui.learnMore}
        viewAll={
          shownCauses.length < allCauses.length
            ? { label: ui.viewAll, href: "/causes" }
            : undefined
        }
      />
    ),
    events: (ctx) => (
      <EventsSection
        {...ctx}
        copy={blocks.events}
        events={shownEvents}
        eventCopy={ui.events}
        viewAll={
          shownEvents.length < allEvents.length
            ? { label: ui.viewAll, href: "/events" }
            : undefined
        }
      />
    ),
    timings: (ctx) => (
      <TimingsSection
        {...ctx}
        copy={blocks.timings}
        timings={timings.daily}
        viewAll={{ label: ui.viewAll, href: "/timings" }}
      />
    ),
    stats: (ctx) => (
      <StatsSection
        {...ctx}
        copy={blocks.stats}
        stats={stats}
        sampleLabel={ui.sampleBadge}
      />
    ),
    gallery: (ctx) => (
      <GallerySection
        {...ctx}
        copy={blocks.gallery}
        items={gallery}
        viewAll={gallery.length > 6 ? { label: ui.viewAll, href: "/gallery" } : undefined}
      />
    ),
    testimonials: (ctx) => (
      <TestimonialsSection
        {...ctx}
        copy={blocks.testimonials}
        reviews={reviews}
        sampleLabel={ui.sampleBadge}
      />
    ),
    live: (ctx) => (
      <LiveSection {...ctx} copy={blocks.live} live={live} playLabel={ui.video.play} />
    ),
    team: (ctx) => (
      <TeamSection
        {...ctx}
        copy={blocks.team}
        team={team}
        sampleLabel={ui.sampleBadge}
      />
    ),
    faq: (ctx) => <FaqSection {...ctx} copy={blocks.faq} faqs={faqs} />,
    volunteerCta: (ctx) => (
      <VolunteerCtaSection
        {...ctx}
        copy={blocks.volunteerCta}
        externalLabel={ui.externalLinkSuffix}
      />
    ),
    cta: (ctx) => (
      <CtaSection {...ctx} copy={blocks.cta} externalLabel={ui.externalLinkSuffix} />
    ),
  };
}
