import { Check, HandHeart } from "lucide-react";

import { Button, Section, SmartLink } from "@/components/primitives";
import type { Site } from "@/lib/schema";

import type { SectionBaseProps } from "./types";

type VolunteerCtaSectionProps = SectionBaseProps & {
  copy: Site["blocks"]["volunteerCta"];
  externalLabel: string;
};

export function VolunteerCtaSection({ id, tone, copy, externalLabel }: VolunteerCtaSectionProps) {
  return (
    <Section id={id} tone={tone} size="sm">
      <div className="grid items-center gap-8 rounded-2xl border bg-card p-6 shadow-sm sm:p-10 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-7">
          {copy.eyebrow ? (
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-highlight">
              <HandHeart className="size-4" aria-hidden="true" />
              {copy.eyebrow}
            </p>
          ) : null}
          <h2 className="font-heading text-3xl font-bold text-card-foreground">{copy.title}</h2>
          <p className="text-muted-foreground">{copy.subtitle}</p>
          <ul className="grid gap-2 pt-1 sm:grid-cols-2">
            {copy.highlights.map((h) => (
              <li key={h} className="flex items-center gap-2 text-sm font-medium">
                <Check className="size-4 shrink-0 text-primary" aria-hidden="true" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
          <Button asChild size="lg" className="h-12 px-6">
            <SmartLink href={copy.primary.href} externalLabel={externalLabel}>
              {copy.primary.label}
            </SmartLink>
          </Button>
          {copy.secondary ? (
            <Button asChild size="lg" variant="outline" className="h-12 px-6">
              <SmartLink href={copy.secondary.href} externalLabel={externalLabel}>
                {copy.secondary.label}
              </SmartLink>
            </Button>
          ) : null}
        </div>
      </div>
    </Section>
  );
}
