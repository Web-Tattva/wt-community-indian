import type { Metadata } from "next";

import { ReportsExplorer } from "@/components/features/reports-explorer";
import { Section } from "@/components/primitives";
import { PageHeader } from "@/components/sections/page-header";
import { SectionList, sharedSections } from "@/components/sections/registry";
import { getReports, getSite } from "@/lib/data";
import { pageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  return pageMetadata(site, {
    title: site.pages.reports.seo.title,
    description: site.pages.reports.seo.description,
    path: "/reports",
  });
}

export default async function ReportsPage() {
  const [site, reports, shared] = await Promise.all([
    getSite(),
    getReports(),
    sharedSections(),
  ]);
  const page = site.pages.reports;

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
          reportsList: (ctx) => (
            <Section {...ctx}>
              <ReportsExplorer
                reports={reports}
                allLabel={page.allLabel}
                downloadLabel={page.downloadLabel}
                previewLabel={page.previewLabel}
                downloadedNote={page.downloadedNote}
              />
            </Section>
          ),
        }}
      />
    </>
  );
}
