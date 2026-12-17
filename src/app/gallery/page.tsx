import type { Metadata } from "next";

import { GalleryExplorer } from "@/components/features/gallery-explorer";
import { Section } from "@/components/primitives";
import { PageHeader } from "@/components/sections/page-header";
import { SectionList, sharedSections } from "@/components/sections/registry";
import { getGallery, getSite } from "@/lib/data";
import { pageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  return pageMetadata(site, {
    title: site.pages.gallery.seo.title,
    description: site.pages.gallery.seo.description,
    path: "/gallery",
  });
}

export default async function GalleryPage() {
  const [site, gallery, shared] = await Promise.all([
    getSite(),
    getGallery(),
    sharedSections(),
  ]);
  const page = site.pages.gallery;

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
          galleryFull: (ctx) => (
            <Section {...ctx}>
              <GalleryExplorer items={gallery} allLabel={page.allLabel} />
            </Section>
          ),
        }}
      />
    </>
  );
}
