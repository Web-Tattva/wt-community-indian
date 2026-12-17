import type { Metadata } from "next";

import { CauseCard } from "@/components/features/cause-card";
import { Grid, Section } from "@/components/primitives";
import { PageHeader } from "@/components/sections/page-header";
import { SectionList, sharedSections } from "@/components/sections/registry";
import { getCauses, getSite } from "@/lib/data";
import { pageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  return pageMetadata(site, {
    title: site.pages.causes.seo.title,
    description: site.pages.causes.seo.description,
    path: "/causes",
  });
}

export default async function CausesPage() {
  const [site, causes, shared] = await Promise.all([
    getSite(),
    getCauses(),
    sharedSections({ allCauses: true }),
  ]);
  const page = site.pages.causes;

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
          causeCatalog: (ctx) => (
            <Section {...ctx}>
              <Grid cols={2}>
                {causes.map((c) => (
                  <CauseCard
                    key={c.slug}
                    cause={c}
                    copy={site.ui.causes}
                    learnMoreLabel={site.ui.learnMore}
                  />
                ))}
              </Grid>
            </Section>
          ),
        }}
      />
    </>
  );
}
