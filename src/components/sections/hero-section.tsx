import { Check } from "lucide-react";

import { AartiTimingsCard } from "@/components/features/aarti-timings-card";
import { MandalaHeroSvg } from "@/components/motion/effects/rangoli-svg";
import { HeavyEffect } from "@/components/motion/heavy-effect";
import { Button, Container, Image, SmartLink } from "@/components/primitives";
import type { Site, TimingsData } from "@/lib/schema";

type HeroSectionProps = {
  hero: Site["pages"]["home"]["hero"];
  timings: TimingsData["daily"];
  externalLabel: string;
};

/**
 * Signature Indian Traditional Hero:
 * - Sacred 12-petal Mandala line-draw SVG via HeavyEffect (poster-first, GSAP when motion enabled)
 * - Temple hero copy + primary/secondary CTAs
 * - Aarti Timings Card + Temple sanctum image
 */
export function HeroSection({ hero, timings, externalLabel }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden bg-background py-12 sm:py-16 lg:py-20">
      {/* Subtle Mandala line-draw ornament */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 hidden size-96 opacity-20 sm:block sm:size-[28rem] lg:right-8 lg:top-4 lg:opacity-25"
      >
        <HeavyEffect
          effect="mandalaHero"
          props={{ className: "size-full" }}
          poster={<MandalaHeroSvg className="size-full" />}
        />
      </div>

      <Container className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="space-y-6 lg:col-span-7">
          {hero.eyebrow ? (
            <p className="inline-flex items-center gap-2 rounded-full border border-highlight/30 bg-accent/60 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-accent-foreground">
              {hero.eyebrow}
            </p>
          ) : null}

          <h1 className="font-heading text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            {hero.title}
          </h1>

          <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">
            {hero.subtitle}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Button asChild size="lg" className="h-12 px-6 text-base">
              <SmartLink href={hero.primaryCta.href} externalLabel={externalLabel}>
                {hero.primaryCta.label}
              </SmartLink>
            </Button>
            {hero.secondaryCta ? (
              <Button asChild size="lg" variant="outline" className="h-12 px-6 text-base">
                <SmartLink href={hero.secondaryCta.href} externalLabel={externalLabel}>
                  {hero.secondaryCta.label}
                </SmartLink>
              </Button>
            ) : null}
          </div>

          {hero.highlights.length > 0 ? (
            <ul className="flex flex-wrap gap-x-6 gap-y-2 pt-2 text-sm font-medium text-foreground">
              {hero.highlights.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <Check className="size-4 shrink-0 text-primary" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        <div className="space-y-5 lg:col-span-5">
          {hero.image ? (
            <div className="relative hidden aspect-16/10 overflow-hidden rounded-2xl border shadow-md sm:block">
              <Image
                image={hero.image}
                loading="eager"
                fetchPriority="high"
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="h-full w-full object-cover"
              />
            </div>
          ) : null}
          <AartiTimingsCard
            title={hero.aartiCardTitle}
            items={timings}
            link={hero.aartiCardLink}
          />
        </div>
      </Container>
    </section>
  );
}
