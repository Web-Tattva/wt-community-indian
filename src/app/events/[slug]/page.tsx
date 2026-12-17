import { ArrowLeft, Calendar, Clock, MapPin } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { EventRsvpForm } from "@/components/features/event-rsvp-form";
import { Image, Section } from "@/components/primitives";
import { PageHeader } from "@/components/sections/page-header";
import { Badge } from "@/components/ui/badge";
import { getEvent, getEvents, getSite } from "@/lib/data";
import { EMPTY_STATIC_PARAM, slugParams } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo/metadata";

export const dynamicParams = false;

export async function generateStaticParams() {
  const events = await getEvents();
  return slugParams(events.map((e) => e.slug));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const [site, ev] = await Promise.all([getSite(), getEvent(slug)]);
  if (!ev) return {};
  return pageMetadata(site, {
    title: ev.seo?.title ?? ev.title,
    description: ev.seo?.description ?? ev.summary,
    path: `/events/${ev.slug}`,
  });
}

export default async function EventDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (slug === EMPTY_STATIC_PARAM) notFound();

  const [site, ev] = await Promise.all([getSite(), getEvent(slug)]);
  if (!ev) notFound();

  const dateLabel = new Date(`${ev.date}T00:00:00`).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
  const spots = Math.max(0, ev.capacity - ev.registered);

  return (
    <>
      <PageHeader
        title={ev.title}
        subtitle={ev.summary}
        breadcrumbs={[
          { name: site.ui.home, path: "/" },
          { name: site.pages.events.header.title, path: "/events" },
          { name: ev.title , path: "/" },
        ]}
        breadcrumbLabel={site.ui.breadcrumb}
      />

      <Section id="event-detail" tone="default">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <div className="relative aspect-16/9 overflow-hidden rounded-2xl border bg-muted">
              <Image
                image={ev.image}
                preload
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="h-full w-full object-cover"
              />
              <Badge className="absolute top-4 left-4 bg-background/90 text-foreground hover:bg-background/90">
                {ev.category}
              </Badge>
            </div>

            <dl className="grid gap-4 rounded-2xl border bg-surface/60 p-5 sm:grid-cols-3">
              <div className="flex items-start gap-2.5">
                <Calendar className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                <div>
                  <dt className="text-xs text-muted-foreground">{site.ui.events.dateLabel}</dt>
                  <dd className="text-sm font-semibold">{dateLabel}</dd>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                <div>
                  <dt className="text-xs text-muted-foreground">{site.ui.events.timeLabel}</dt>
                  <dd className="text-sm font-semibold">{ev.time}</dd>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                <div>
                  <dt className="text-xs text-muted-foreground">{site.ui.events.venueLabel}</dt>
                  <dd className="text-sm font-semibold">{ev.venue}</dd>
                </div>
              </div>
            </dl>

            <div className="space-y-4">
              {ev.description.map((p) => (
                <p key={p} className="leading-relaxed text-muted-foreground">
                  {p}
                </p>
              ))}
            </div>

            <div className="rounded-2xl border bg-card p-6 shadow-sm">
              <h2 className="font-heading text-xl font-semibold">{site.ui.events.scheduleTitle}</h2>
              <ul className="mt-4 divide-y">
                {ev.schedule.map((s) => (
                  <li key={s.time} className="flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:gap-6">
                    <span className="w-24 shrink-0 text-sm font-semibold text-primary tabular-nums">
                      {s.time}
                    </span>
                    <span className="text-sm text-card-foreground">{s.activity}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              href="/events"
              className="inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-primary hover:underline underline-offset-4"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              {site.ui.backToEvents}
            </Link>
          </div>

          <div className="lg:col-span-5">
            <div className="sticky top-24 space-y-4">
              <div className="flex items-center justify-between rounded-xl border bg-surface px-4 py-3 text-sm">
                <span className="font-medium">
                  {ev.passPriceInr > 0
                    ? `${site.ui.events.sevaPassLabel}: ₹${ev.passPriceInr}`
                    : site.ui.events.freeEntry}
                </span>
                <span className="text-xs font-semibold text-highlight">
                  {spots} {site.ui.events.spotsLeft}
                </span>
              </div>

              <EventRsvpForm
                eventSlug={ev.slug}
                eventTitle={ev.title}
                passPriceInr={ev.passPriceInr}
                copy={site.pages.events.rsvp}
                endpoint={site.forms.endpoint}
              />
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
