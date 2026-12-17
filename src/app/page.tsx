import type { Metadata } from "next";

import { CountdownSection } from "@/components/sections/countdown-section";
import { HeroSection } from "@/components/sections/hero-section";
import { SectionList, sharedSections } from "@/components/sections/registry";
import { getEvents, getSite, getTimings } from "@/lib/data";
import { pageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  return pageMetadata(site, {
    title: site.pages.home.seo.title,
    description: site.pages.home.seo.description,
    path: "/",
  });
}

export default async function HomePage() {
  const [site, timings, events, shared] = await Promise.all([
    getSite(),
    getTimings(),
    getEvents(),
    sharedSections(),
  ]);

  const home = site.pages.home;
  const countdownEvent =
    events.find((e) => e.slug === home.countdown.eventSlug) ?? events[0];

  return (
    <SectionList
      order={home.sections}
      sections={{
        ...shared,
        hero: () => (
          <HeroSection
            hero={home.hero}
            timings={timings.daily}
            externalLabel={site.ui.externalLinkSuffix}
          />
        ),
        countdown: (ctx) =>
          countdownEvent ? (
            <CountdownSection {...ctx} copy={home.countdown} event={countdownEvent} />
          ) : null,
      }}
    />
  );
}
