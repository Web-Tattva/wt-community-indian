import type { Metadata } from "next";

import { VolunteerForm } from "@/components/features/volunteer-form";
import { Section } from "@/components/primitives";
import { PageHeader } from "@/components/sections/page-header";
import { SectionList, sharedSections } from "@/components/sections/registry";
import { getSite } from "@/lib/data";
import { pageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  return pageMetadata(site, {
    title: site.pages.volunteer.seo.title,
    description: site.pages.volunteer.seo.description,
    path: "/volunteer",
  });
}

export default async function VolunteerPage() {
  const [site, shared] = await Promise.all([getSite(), sharedSections()]);
  const page = site.pages.volunteer;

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
          volunteerForm: (ctx) => (
            <Section {...ctx}>
              <VolunteerForm copy={page.form} endpoint={site.forms.endpoint} />
            </Section>
          ),
        }}
      />
    </>
  );
}
