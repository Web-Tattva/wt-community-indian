import { ArrowRight, MapPin } from "lucide-react";
import Link from "next/link";

import { Button, Grid, Image, Section, SectionHeading } from "@/components/primitives";
import { Badge } from "@/components/ui/badge";
import { eventPath } from "@/lib/routes";
import type { Link as LinkType, TempleEvent, UiStrings } from "@/lib/schema";

import type { SectionWithCopyProps } from "./types";

type EventsSectionProps = SectionWithCopyProps & {
  events: TempleEvent[];
  eventCopy: UiStrings["events"];
  viewAll?: LinkType;
};

export function EventsSection({ id, tone, copy, events, eventCopy, viewAll }: EventsSectionProps) {
  if (events.length === 0) return null;

  return (
    <Section id={id} tone={tone}>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionHeading
          id={`${id}-heading`}
          eyebrow={copy.eyebrow}
          title={copy.title}
          subtitle={copy.subtitle}
        />
        {viewAll ? (
          <Button asChild variant="outline" className="h-10">
            <Link href={viewAll.href} className="inline-flex items-center gap-1.5">
              {viewAll.label}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </Button>
        ) : null}
      </div>

      <Grid cols={3} className="mt-10">
        {events.map((ev) => {
          const dateLabel = new Date(`${ev.date}T00:00:00`).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          });
          return (
            <article
              key={ev.slug}
              className="flex flex-col overflow-hidden rounded-2xl border bg-card shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="relative aspect-16/10 w-full overflow-hidden bg-muted">
                <Image
                  image={ev.image}
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="h-full w-full object-cover"
                />
                <Badge className="absolute top-3 left-3 bg-background/90 text-foreground hover:bg-background/90">
                  {ev.category}
                </Badge>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-highlight">
                  {dateLabel} • {ev.time}
                </p>
                <h3 className="mt-1.5 font-heading text-xl font-semibold text-card-foreground">
                  <Link href={eventPath(ev.slug)} className="hover:text-primary transition-colors">
                    {ev.title}
                  </Link>
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">{ev.summary}</p>
                <p className="mt-3 flex items-center gap-1.5 text-xs text-muted-foreground">
                  <MapPin className="size-3.5 shrink-0 text-primary" aria-hidden="true" />
                  <span>{ev.venue}</span>
                </p>
                <div className="mt-5 pt-2">
                  <Button asChild className="h-10 w-full">
                    <Link href={eventPath(ev.slug)}>{eventCopy.rsvpCta}</Link>
                  </Button>
                </div>
              </div>
            </article>
          );
        })}
      </Grid>
    </Section>
  );
}
