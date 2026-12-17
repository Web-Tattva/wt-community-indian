import type { Metadata } from "next";

import { ContactForm } from "@/components/features/contact-form";
import { JsonLd } from "@/components/features/json-ld";
import { MapEmbed } from "@/components/features/map-embed";
import { Heading, Section, SectionHeading } from "@/components/primitives";
import { ContactDetails } from "@/components/sections/contact-details";
import { PageHeader } from "@/components/sections/page-header";
import { SectionList, sharedSections } from "@/components/sections/registry";
import { getCauses, getLegalPages, getSite } from "@/lib/data";
import { breadcrumbJsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";
import { directionsHref, mapEmbedSrc } from "@/lib/site-utils";

const PATH = "/contact";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  const { seo } = site.pages.contact;
  return pageMetadata(site, { title: seo.title, description: seo.description, path: PATH });
}

export default async function ContactPage() {
  const [site, causes, legalPages, shared] = await Promise.all([
    getSite(),
    getCauses(),
    getLegalPages(),
    sharedSections(),
  ]);
  const privacy = legalPages.find((p) => p.key === "privacy");
  const { ui } = site;
  const page = site.pages.contact;
  const crumbs = [
    { name: ui.home, path: "/" },
    { name: page.header.title, path: PATH },
  ];

  return (
    <>
      <PageHeader {...page.header} breadcrumbs={crumbs} breadcrumbLabel={ui.breadcrumb} />

      <SectionList
        order={page.sections}
        sections={{
          ...shared,
          contactMain: (ctx) => (
            <Section {...ctx}>
              <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
                <div>
                  <Heading level={2} size="lg" className="mb-2">
                    {page.form.title}
                  </Heading>
                  {page.form.subtitle ? (
                    <p className="mb-8 text-muted-foreground">{page.form.subtitle}</p>
                  ) : null}
                  <ContactForm
                    copy={ui.form}
                    privacy={{
                      label: ui.cookie.policyLink,
                      href: privacy ? `/legal/${privacy.slug}` : null,
                    }}
                    topics={causes.map((c) => ({ value: c.title, label: c.title }))}
                    endpoint={site.forms.endpoint}
                  />
                </div>
                <div>
                  <Heading level={2} size="lg" className="mb-8">
                    {page.info.title}
                  </Heading>
                  <ContactDetails site={site} />
                </div>
              </div>
            </Section>
          ),
          map: (ctx) => (
            <Section {...ctx} aria-labelledby="contact-map">
              <SectionHeading id="contact-map" {...page.map} />
              <MapEmbed
                src={mapEmbedSrc(site)}
                title={ui.map.iframeTitle}
                loadLabel={ui.map.load}
                note={ui.map.note}
                directionsHref={directionsHref(site)}
                directionsLabel={ui.getDirections}
                externalLabel={ui.externalLinkSuffix}
              />
            </Section>
          ),
        }}
      />

      <JsonLd data={breadcrumbJsonLd(site, crumbs)} />
    </>
  );
}
