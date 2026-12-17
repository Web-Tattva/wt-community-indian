import { Quote, Star } from "lucide-react";

import { Grid, Section, SectionHeading } from "@/components/primitives";
import { Badge } from "@/components/ui/badge";
import type { Testimonial } from "@/lib/schema";

import type { SectionWithCopyProps } from "./types";

type TestimonialsSectionProps = SectionWithCopyProps & {
  reviews: Testimonial[];
  sampleLabel: string;
};

export function TestimonialsSection({
  id,
  tone,
  copy,
  reviews,
  sampleLabel,
}: TestimonialsSectionProps) {
  if (reviews.length === 0) return null;

  return (
    <Section id={id} tone={tone}>
      <SectionHeading
        id={`${id}-heading`}
        eyebrow={copy.eyebrow}
        title={copy.title}
        subtitle={copy.subtitle}
      />

      <Grid cols={3} className="mt-10">
        {reviews.map((r) => (
          <figure key={r.name} className="flex flex-col justify-between rounded-2xl border bg-card p-6 shadow-sm">
            <div>
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-0.5 text-highlight" aria-label={`${r.rating} out of 5`}>
                  {Array.from({ length: r.rating }).map((_, idx) => (
                    <Star key={idx} className="size-4 fill-current" aria-hidden="true" />
                  ))}
                </div>
                {r.sample ? <Badge variant="outline">{sampleLabel}</Badge> : null}
              </div>
              <Quote className="mt-4 size-5 text-primary/40" aria-hidden="true" />
              <blockquote className="mt-2 text-sm leading-relaxed text-card-foreground">
                {r.quote}
              </blockquote>
            </div>
            <figcaption className="mt-5 border-t pt-3 text-sm">
              <p className="font-semibold text-card-foreground">{r.name}</p>
              {r.location ? <p className="text-xs text-muted-foreground">{r.location}</p> : null}
            </figcaption>
          </figure>
        ))}
      </Grid>
    </Section>
  );
}
