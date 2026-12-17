import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { CauseCard } from "@/components/features/cause-card";
import { Button, Grid, Section, SectionHeading } from "@/components/primitives";
import type { Cause, Link as LinkType, UiStrings } from "@/lib/schema";

import type { SectionWithCopyProps } from "./types";

type CausesSectionProps = SectionWithCopyProps & {
  causes: Cause[];
  causeCopy: UiStrings["causes"];
  learnMoreLabel: string;
  viewAll?: LinkType;
};

export function CausesSection({
  id,
  tone,
  copy,
  causes,
  causeCopy,
  learnMoreLabel,
  viewAll,
}: CausesSectionProps) {
  if (causes.length === 0) return null;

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
        {causes.map((cause) => (
          <CauseCard
            key={cause.slug}
            cause={cause}
            copy={causeCopy}
            learnMoreLabel={learnMoreLabel}
          />
        ))}
      </Grid>
    </Section>
  );
}
