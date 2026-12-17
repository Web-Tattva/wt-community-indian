import { Check } from "lucide-react";
import type { Metadata } from "next";

import { Grid, Icon, Section } from "@/components/primitives";
import { PageHeader } from "@/components/sections/page-header";
import { SectionList, sharedSections } from "@/components/sections/registry";
import { Badge } from "@/components/ui/badge";
import { getSite, getTimings } from "@/lib/data";
import { pageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  return pageMetadata(site, {
    title: site.pages.timings.seo.title,
    description: site.pages.timings.seo.description,
    path: "/timings",
  });
}

export default async function TimingsPage() {
  const [site, timings, shared] = await Promise.all([
    getSite(),
    getTimings(),
    sharedSections(),
  ]);
  const page = site.pages.timings;

  return (
    <>
      <PageHeader
        title={page.header.title}
        subtitle={page.header.subtitle}
        breadcrumbs={[
          { name: site.ui.home, path: "/" },
          { name: page.header.title , path: "/" },
        ]}
        breadcrumbLabel={site.ui.breadcrumb}
      />

      <SectionList
        order={page.sections}
        sections={{
          ...shared,
          timingsSchedule: (ctx) => (
            <Section {...ctx}>
              <div className="space-y-12">
                <div>
                  <h2 className="font-heading text-2xl font-bold">{page.dailyTitle}</h2>
                  <Grid cols={3} className="mt-6">
                    {timings.daily.map((item) => (
                      <div
                        key={item.id}
                        className={`rounded-2xl border bg-card p-6 shadow-sm ${
                          item.highlight ? "border-primary/40" : ""
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                            <Icon name={item.icon} className="size-5" />
                          </span>
                          <Badge variant={item.highlight ? "default" : "secondary"} className="tabular-nums">
                            {item.time}
                          </Badge>
                        </div>
                        <h3 className="mt-4 font-heading text-lg font-semibold">{item.name}</h3>
                        {item.sanskritName ? (
                          <p className="text-xs font-medium text-highlight">{item.sanskritName}</p>
                        ) : null}
                        <p className="mt-2 text-sm text-muted-foreground">{item.description}</p>
                      </div>
                    ))}
                  </Grid>
                </div>

                <div className="grid gap-8 lg:grid-cols-12">
                  <div className="space-y-4 lg:col-span-7">
                    <h2 className="font-heading text-2xl font-bold">{page.specialTitle}</h2>
                    <div className="space-y-3">
                      {timings.specialDays.map((sp) => (
                        <div key={sp.day} className="rounded-2xl border bg-card p-5 shadow-sm">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="text-xs font-semibold uppercase tracking-wider text-highlight">
                              {sp.day}
                            </span>
                            <Badge variant="outline" className="tabular-nums">
                              {sp.timings}
                            </Badge>
                          </div>
                          <h3 className="mt-1.5 font-heading text-lg font-semibold">{sp.title}</h3>
                          <p className="mt-1 text-sm text-muted-foreground">{sp.note}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4 lg:col-span-5">
                    <h2 className="font-heading text-2xl font-bold">{page.guidelinesTitle}</h2>
                    <ul className="space-y-3 rounded-2xl border bg-card p-6 shadow-sm">
                      {timings.guidelines.map((g) => (
                        <li key={g} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                          <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                          <span>{g}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </Section>
          ),
        }}
      />
    </>
  );
}
