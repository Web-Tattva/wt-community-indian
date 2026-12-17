import { FestivalCountdown } from "@/components/features/festival-countdown";
import { Section } from "@/components/primitives";
import { eventPath } from "@/lib/routes";
import type { Site, TempleEvent } from "@/lib/schema";

import type { SectionBaseProps } from "./types";

type CountdownSectionProps = SectionBaseProps & {
  copy: Site["pages"]["home"]["countdown"];
  event: TempleEvent;
};

export function CountdownSection({ id, tone = "surface", copy, event }: CountdownSectionProps) {
  const formattedDate = new Date(`${event.date}T00:00:00`).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  return (
    <Section id={id} tone={tone} size="sm">
      <div className="rounded-2xl border border-highlight/30 bg-card p-6 shadow-sm sm:p-8">
        <div className="grid items-center gap-6 lg:grid-cols-12">
          <div className="space-y-1.5 lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-highlight">
              {copy.eyebrow}
            </p>
            <h2 className="font-heading text-2xl font-bold text-card-foreground sm:text-3xl">
              {copy.title}
            </h2>
            <p className="text-sm text-muted-foreground">{copy.subtitle}</p>
          </div>

          <div className="lg:col-span-6">
            <FestivalCountdown
              targetDate={event.date}
              labels={{
                days: copy.daysLabel,
                hours: copy.hoursLabel,
                mins: copy.minsLabel,
                secs: copy.secsLabel,
              }}
              eventHref={eventPath(event.slug)}
              ctaLabel={copy.ctaLabel}
              eventDateFormatted={`${formattedDate} • ${event.time}`}
            />
          </div>
        </div>
      </div>
    </Section>
  );
}
