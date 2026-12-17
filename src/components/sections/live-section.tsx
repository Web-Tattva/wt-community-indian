import { Radio } from "lucide-react";

import { YouTubeLite } from "@/components/features/youtube-lite";
import { Section, SectionHeading } from "@/components/primitives";
import { Badge } from "@/components/ui/badge";
import type { LiveData } from "@/lib/schema";

import type { SectionWithCopyProps } from "./types";

type LiveSectionProps = SectionWithCopyProps & {
  live: LiveData;
  playLabel: string;
};

export function LiveSection({ id, tone, copy, live, playLabel }: LiveSectionProps) {
  return (
    <Section id={id} tone={tone}>
      <SectionHeading
        id={`${id}-heading`}
        eyebrow={copy.eyebrow}
        title={copy.title}
        subtitle={copy.subtitle}
      />

      <div className="mt-8 grid items-center gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <YouTubeLite
            videoId={live.youtubeId}
            title={live.streamTitle}
            playLabel={playLabel}
            poster={live.poster.src}
          />
        </div>

        <div className="space-y-4 rounded-2xl border bg-card p-6 shadow-sm lg:col-span-5">
          <Badge variant="secondary" className="inline-flex items-center gap-1.5">
            <Radio className="size-3.5 text-primary" aria-hidden="true" />
            {live.statusLabel}
          </Badge>
          <h3 className="font-heading text-xl font-semibold text-card-foreground">
            {live.streamTitle}
          </h3>
          <p className="text-sm text-muted-foreground">{live.scheduleNote}</p>
          <ul className="divide-y border-t pt-2">
            {live.dailyBroadcasts.map((b) => (
              <li key={b.title} className="flex items-center justify-between gap-3 py-2.5 text-sm">
                <span className="font-medium text-card-foreground">{b.title}</span>
                <span className="shrink-0 font-semibold text-primary tabular-nums">{b.time}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
