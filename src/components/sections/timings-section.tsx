import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { Button, Grid, Icon, Section, SectionHeading } from "@/components/primitives";
import { Badge } from "@/components/ui/badge";
import type { Link as LinkType, TimingsData } from "@/lib/schema";

import type { SectionWithCopyProps } from "./types";

type TimingsSectionProps = SectionWithCopyProps & {
  timings: TimingsData["daily"];
  viewAll?: LinkType;
};

export function TimingsSection({ id, tone, copy, timings, viewAll }: TimingsSectionProps) {
  if (timings.length === 0) return null;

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
        {timings.slice(0, 6).map((item) => (
          <div
            key={item.id}
            className={`rounded-2xl border bg-card p-5 shadow-sm ${
              item.highlight ? "border-primary/40" : ""
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Icon name={item.icon} className="size-4" />
              </span>
              <Badge variant={item.highlight ? "default" : "secondary"} className="tabular-nums">
                {item.time}
              </Badge>
            </div>
            <h3 className="mt-3 font-heading text-lg font-semibold text-card-foreground">{item.name}</h3>
            {item.sanskritName ? (
              <p className="text-xs font-medium text-highlight">{item.sanskritName}</p>
            ) : null}
            <p className="mt-2 text-sm text-muted-foreground">{item.description}</p>
          </div>
        ))}
      </Grid>
    </Section>
  );
}
