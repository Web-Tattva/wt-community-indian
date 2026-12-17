import { Grid, Icon, Section, SectionHeading } from "@/components/primitives";
import type { TrustBadge } from "@/lib/schema";

import type { SectionWithCopyProps } from "./types";

type TrustBadgesSectionProps = SectionWithCopyProps & {
  badges: TrustBadge[];
};

export function TrustBadgesSection({ id, tone, copy, badges }: TrustBadgesSectionProps) {
  if (badges.length === 0) return null;

  return (
    <Section id={id} tone={tone} size="sm">
      <SectionHeading
        id={`${id}-heading`}
        eyebrow={copy.eyebrow}
        title={copy.title}
        subtitle={copy.subtitle}
      />
      <Grid cols={4} className="mt-8">
        {badges.map((b) => (
          <div key={b.title} className="rounded-xl border bg-card p-5 shadow-sm">
            <span className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Icon name={b.icon} className="size-5" />
            </span>
            <h3 className="mt-3 font-heading text-base font-semibold text-card-foreground">{b.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{b.text}</p>
          </div>
        ))}
      </Grid>
    </Section>
  );
}
