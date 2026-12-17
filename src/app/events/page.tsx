import type { Metadata } from "next";

import { EventsExplorer } from "@/components/features/events-explorer";
import { Section } from "@/components/primitives";
import { PageHeader } from "@/components/sections/page-header";
import { SectionList, sharedSections } from "@/components/sections/registry";
import { getEvents, getSite } from "@/lib/data";
import { pageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  return pageMetadata(site, {
    title: site.pages.events.seo.title,
    description: site.pages.events.seo.description,
    path: "/events",
  });
}

export default async function EventsPage() {
  const [site, events, shared] = await Promise.all([
    getSite(),
    getEvents(),
    sharedSections({ allEvents: true }),
  ]);
  const page = site.pages.events;
  const trimmedEvents = events.map((e) => ({
    slug: e.slug,
    title: e.title,
    category: e.category,
    date: e.date,
    time: e.time,
    venue: e.venue,
    summary: e.summary,
    image: e.image,
    entryType: e.entryType,
    passPriceInr: e.passPriceInr,
    capacity: e.capacity,
    registered: e.registered,
  }));

  return (
    <>
      <PageHeader
        title={page.header.title}
        subtitle={page.header.subtitle}
        breadcrumbs={[
          { name: site.ui.home, path: "/" },
          { name: page.header.title , path: "/" },
        ]}
        breadcrumbLabel={site.ui.breadcrumb}
      />

      <SectionList
        order={page.sections}
        sections={{
          ...shared,
          eventsExplorer: (ctx) => (
            <Section {...ctx}>
              <EventsExplorer events={trimmedEvents} copy={site.ui.events} />
            </Section>
          ),
        }}
      />
    </>
  );
}
