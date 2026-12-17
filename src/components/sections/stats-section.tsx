import { Section, SectionHeading } from "@/components/primitives";
import { Badge } from "@/components/ui/badge";
import type { Stat } from "@/lib/schema";

import type { SectionWithCopyProps } from "./types";

type StatsSectionProps = SectionWithCopyProps & {
  stats: Stat[];
  sampleLabel: string;
};

export function StatsSection({ id, tone, copy, stats, sampleLabel }: StatsSectionProps) {
  if (stats.length === 0) return null;

  return (
    <Section id={id} tone={tone} size="sm">
      <SectionHeading
        id={`${id}-heading`}
        eyebrow={copy.eyebrow}
        title={copy.title}
        subtitle={copy.subtitle}
        align="center"
      />
      <dl className="mt-10 grid grid-cols-2 gap-6 lg:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="flex flex-col-reverse items-center gap-1.5 rounded-2xl border bg-card p-6 text-center shadow-sm"
          >
            <dt className="text-sm font-medium text-muted-foreground">
              {stat.label}
              {stat.sample ? (
                <Badge variant="outline" className="ml-2 text-[10px]">
                  {sampleLabel}
                </Badge>
              ) : null}
            </dt>
            <dd className="font-heading text-3xl font-extrabold text-primary sm:text-4xl">
              {stat.value}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
