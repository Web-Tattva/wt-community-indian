import type { Metadata } from "next";

import { Grid, Icon, Image, Section, SectionHeading } from "@/components/primitives";
import { PageHeader } from "@/components/sections/page-header";
import { SectionList, sharedSections } from "@/components/sections/registry";
import { getSite } from "@/lib/data";
import { pageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  return pageMetadata(site, {
    title: site.pages.about.seo.title,
    description: site.pages.about.seo.description,
    path: "/about",
  });
}

export default async function AboutPage() {
  const [site, shared] = await Promise.all([getSite(), sharedSections()]);
  const about = site.pages.about;

  return (
    <>
      <PageHeader
        title={about.header.title}
        subtitle={about.header.subtitle}
        breadcrumbs={[
          { name: site.ui.home, path: "/" },
          { name: about.header.title , path: "/" },
        ]}
        breadcrumbLabel={site.ui.breadcrumb}
      />

      <SectionList
        order={about.sections}
        sections={{
          ...shared,
          story: (ctx) => (
            <Section {...ctx}>
              <div className="grid items-center gap-10 lg:grid-cols-12">
                <div className="space-y-4 lg:col-span-7">
                  <h2 id={`${ctx.id}-heading`} className="font-heading text-3xl font-bold">
                    {about.story.title}
                  </h2>
                  {about.story.paragraphs.map((p) => (
                    <p key={p} className="leading-relaxed text-muted-foreground">
                      {p}
                    </p>
                  ))}
                </div>
                {about.story.image ? (
                  <div className="relative aspect-square overflow-hidden rounded-2xl border shadow-sm lg:col-span-5">
                    <Image
                      image={about.story.image}
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="h-full w-full object-cover"
                    />
                  </div>
                ) : null}
              </div>
            </Section>
          ),
          values: (ctx) => (
            <Section {...ctx}>
              <SectionHeading
                id={`${ctx.id}-heading`}
                eyebrow={about.values.eyebrow}
                title={about.values.title}
                subtitle={about.values.subtitle}
              />
              <Grid cols={2} className="mt-10">
                {about.values.items.map((v) => (
                  <div key={v.title} className="flex gap-4 rounded-2xl border bg-card p-6 shadow-sm">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <Icon name={v.icon} className="size-5" />
                    </span>
                    <div>
                      <h3 className="font-heading text-lg font-semibold">{v.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                        {v.description}
                      </p>
                    </div>
                  </div>
                ))}
              </Grid>
            </Section>
          ),
        }}
      />
    </>
  );
}
