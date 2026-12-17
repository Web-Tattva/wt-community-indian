import type { Metadata } from "next";

import { PageHeader } from "@/components/sections/page-header";
import { SectionList, sharedSections } from "@/components/sections/registry";
import { getSite } from "@/lib/data";
import { pageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  return pageMetadata(site, {
    title: site.pages.faq.seo.title,
    description: site.pages.faq.seo.description,
    path: "/faq",
  });
}

export default async function FaqPage() {
  const [site, shared] = await Promise.all([getSite(), sharedSections()]);
  const page = site.pages.faq;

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

      <SectionList order={page.sections} sections={shared} />
    </>
  );
}
