import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { Button, Grid, Image, Section, SectionHeading } from "@/components/primitives";
import type { GalleryItem, Link as LinkType } from "@/lib/schema";

import type { SectionWithCopyProps } from "./types";

type GallerySectionProps = SectionWithCopyProps & {
  items: GalleryItem[];
  viewAll?: LinkType;
};

export function GallerySection({ id, tone, copy, items, viewAll }: GallerySectionProps) {
  if (items.length === 0) return null;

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
        {items.slice(0, 6).map((item) => (
          <figure key={item.src} className="overflow-hidden rounded-2xl border bg-card shadow-sm">
            <div className="relative aspect-4/3 w-full overflow-hidden bg-muted">
              <Image
                image={item}
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="h-full w-full object-cover"
              />
            </div>
            <figcaption className="p-4">
              <p className="font-heading text-base font-semibold">{item.title}</p>
              {item.caption ? <p className="mt-1 text-xs text-muted-foreground">{item.caption}</p> : null}
            </figcaption>
          </figure>
        ))}
      </Grid>
    </Section>
  );
}
