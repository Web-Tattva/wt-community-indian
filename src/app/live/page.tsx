import { Radio } from "lucide-react";
import type { Metadata } from "next";

import { YouTubeLite } from "@/components/features/youtube-lite";
import { Grid, Section } from "@/components/primitives";
import { PageHeader } from "@/components/sections/page-header";
import { SectionList, sharedSections } from "@/components/sections/registry";
import { Badge } from "@/components/ui/badge";
import { getLive, getSite } from "@/lib/data";
import { pageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  return pageMetadata(site, {
    title: site.pages.live.seo.title,
    description: site.pages.live.seo.description,
    path: "/live",
  });
}

export default async function LivePage() {
  const [site, live, shared] = await Promise.all([
    getSite(),
    getLive(),
    sharedSections(),
  ]);
  const page = site.pages.live;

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
          liveStream: (ctx) => (
            <Section {...ctx}>
              <div className="space-y-12">
                <div className="grid items-start gap-8 lg:grid-cols-12">
                  <div className="space-y-4 lg:col-span-8">
                    <YouTubeLite
                      videoId={live.youtubeId}
                      title={live.streamTitle}
                      playLabel={site.ui.video.play}
                      poster={live.poster.src}
                    />
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h2 className="font-heading text-2xl font-bold">{live.streamTitle}</h2>
                      <Badge variant="secondary" className="inline-flex items-center gap-1.5">
                        <Radio className="size-3.5 text-primary" aria-hidden="true" />
                        {live.statusLabel}
                      </Badge>
                    </div>
                    <p className="text-muted-foreground">{live.scheduleNote}</p>
                  </div>

                  <div className="rounded-2xl border bg-card p-6 shadow-sm lg:col-span-4">
                    <h2 className="font-heading text-lg font-semibold">{page.scheduleTitle}</h2>
                    <ul className="mt-4 divide-y">
                      {live.dailyBroadcasts.map((b) => (
                        <li key={b.title} className="py-3 first:pt-0 last:pb-0">
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-medium text-sm">{b.title}</span>
                            <span className="text-xs font-semibold text-primary tabular-nums">
                              {b.time}
                            </span>
                          </div>
                          <p className="mt-1 text-xs text-muted-foreground">{b.note}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div>
                  <h2 className="font-heading text-2xl font-bold">{page.highlightsTitle}</h2>
                  <Grid cols={3} className="mt-6">
                    {live.highlights.map((h) => (
                      <div key={h.title} className="space-y-3 rounded-2xl border bg-card p-4 shadow-sm">
                        <YouTubeLite
                          videoId={h.youtubeId}
                          title={h.title}
                          playLabel={site.ui.video.play}
                          poster={live.poster.src}
                        />
                        <div>
                          <p className="text-xs font-semibold text-highlight">
                            {h.date} • {h.duration}
                          </p>
                          <h3 className="mt-1 font-heading text-base font-semibold">{h.title}</h3>
                        </div>
                      </div>
                    ))}
                  </Grid>
                </div>
              </div>
            </Section>
          ),
        }}
      />
    </>
  );
}
