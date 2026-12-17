import type { Metadata } from "next";
import { Suspense } from "react";

import { DonateFlow } from "@/components/features/donate-flow";
import { Section } from "@/components/primitives";
import { PageHeader } from "@/components/sections/page-header";
import { SectionList, sharedSections } from "@/components/sections/registry";
import { getCauses, getSite } from "@/lib/data";
import { pageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  return pageMetadata(site, {
    title: site.pages.donate.seo.title,
    description: site.pages.donate.seo.description,
    path: "/donate",
  });
}

export default async function DonatePage() {
  const [site, causes, shared] = await Promise.all([
    getSite(),
    getCauses(),
    sharedSections(),
  ]);
  const page = site.pages.donate;
  const trimmedCauses = causes.map((c) => ({
    slug: c.slug,
    title: c.title,
    suggestedAmounts: c.suggestedAmounts,
  }));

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
          donateFlow: (ctx) => (
            <Section {...ctx}>
              <Suspense fallback={<div className="h-96 rounded-2xl border bg-card animate-pulse" />}>
                <DonateFlow
                  config={page.flow}
                  causes={trimmedCauses}
                  trustName={site.business.legalName}
                  endpoint={site.forms.endpoint}
                />
              </Suspense>
            </Section>
          ),
        }}
      />
    </>
  );
}
