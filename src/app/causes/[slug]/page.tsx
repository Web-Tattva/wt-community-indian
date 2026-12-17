import { ArrowLeft, Check } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { CauseCard } from "@/components/features/cause-card";
import { Grid, Image, Section } from "@/components/primitives";
import { PageHeader } from "@/components/sections/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getCause, getCauses, getSite } from "@/lib/data";
import { EMPTY_STATIC_PARAM, slugParams } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo/metadata";

const inr = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 });

export const dynamicParams = false;

export async function generateStaticParams() {
  const causes = await getCauses();
  return slugParams(causes.map((c) => c.slug));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const [site, cause] = await Promise.all([getSite(), getCause(slug)]);
  if (!cause) return {};
  return pageMetadata(site, {
    title: cause.seo?.title ?? cause.title,
    description: cause.seo?.description ?? cause.summary,
    path: `/causes/${cause.slug}`,
  });
}

export default async function CauseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (slug === EMPTY_STATIC_PARAM) notFound();

  const [site, cause, allCauses] = await Promise.all([
    getSite(),
    getCause(slug),
    getCauses(),
  ]);
  if (!cause) notFound();

  const pct = Math.min(100, Math.round((cause.raisedInr / cause.goalInr) * 100));
  const detailCopy = site.pages.causes.detail;
  const others = allCauses.filter((c) => c.slug !== cause.slug).slice(0, 2);

  return (
    <>
      <PageHeader
        title={cause.title}
        subtitle={cause.summary}
        breadcrumbs={[
          { name: site.ui.home, path: "/" },
          { name: site.pages.causes.header.title, path: "/causes" },
          { name: cause.title , path: "/" },
        ]}
        breadcrumbLabel={site.ui.breadcrumb}
      />

      <Section id="cause-detail" tone="default">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <div className="relative aspect-16/10 overflow-hidden rounded-2xl border bg-muted">
              <Image
                image={cause.image}
                preload
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="h-full w-full object-cover"
              />
              <Badge className="absolute top-4 left-4 bg-background/90 text-foreground hover:bg-background/90">
                {cause.category}
              </Badge>
            </div>

            <div className="space-y-4">
              {cause.description.map((p) => (
                <p key={p} className="leading-relaxed text-muted-foreground">
                  {p}
                </p>
              ))}
            </div>

            <div className="rounded-2xl border bg-surface/60 p-6">
              <h2 className="font-heading text-xl font-semibold">{detailCopy.benefitsTitle}</h2>
              <ul className="mt-4 space-y-2.5">
                {cause.benefits.map((b) => (
                  <li key={b} className="flex items-start gap-2.5 text-sm">
                    <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              href="/causes"
              className="inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-primary hover:underline underline-offset-4"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              {site.ui.backToCauses}
            </Link>
          </div>

          <div className="lg:col-span-5">
            <div className="sticky top-24 space-y-5 rounded-2xl border bg-card p-6 shadow-sm sm:p-8">
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-highlight">
                  {cause.supporters} {site.ui.causes.supportersLabel}
                </p>
                <div className="flex items-baseline justify-between">
                  <span className="font-heading text-2xl font-bold text-card-foreground tabular-nums">
                    ₹{inr.format(cause.raisedInr)}
                  </span>
                  <span className="text-sm text-muted-foreground tabular-nums">
                    {site.ui.causes.raisedOf} ₹{inr.format(cause.goalInr)} ({pct}%)
                  </span>
                </div>
                <div
                  role="progressbar"
                  aria-valuenow={pct}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  className="h-3 w-full overflow-hidden rounded-full bg-secondary"
                >
                  <div className="h-full rounded-full bg-primary" style={{ width: `${pct}%` }} />
                </div>
              </div>

              {cause.sevaDakshina ? (
                <div className="rounded-xl border bg-surface/70 px-4 py-3 text-sm">
                  <span className="text-muted-foreground">{site.ui.causes.sevaDakshinaLabel}: </span>
                  <span className="font-heading font-bold text-primary tabular-nums">
                    ₹{inr.format(cause.sevaDakshina)}
                  </span>
                </div>
              ) : null}

              <div className="space-y-2">
                <h2 className="font-heading text-lg font-semibold">{detailCopy.ctaTitle}</h2>
                {detailCopy.ctaSubtitle ? (
                  <p className="text-sm text-muted-foreground">{detailCopy.ctaSubtitle}</p>
                ) : null}
              </div>

              <Button asChild size="lg" className="h-12 w-full text-base">
                <Link href={`/donate?cause=${cause.slug}`}>{site.ui.causes.donateCta}</Link>
              </Button>
            </div>
          </div>
        </div>
      </Section>

      {others.length > 0 ? (
        <Section id="other-causes" tone="surface">
          <h2 className="font-heading text-2xl font-bold">{detailCopy.otherCausesTitle}</h2>
          <Grid cols={2} className="mt-8">
            {others.map((c) => (
              <CauseCard
                key={c.slug}
                cause={c}
                copy={site.ui.causes}
                learnMoreLabel={site.ui.learnMore}
              />
            ))}
          </Grid>
        </Section>
      ) : null}
    </>
  );
}
