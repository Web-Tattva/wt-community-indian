import { Section } from "@/components/primitives";
import type { Site } from "@/lib/schema";

import { CtaBand } from "./cta-band";
import type { SectionBaseProps } from "./types";

type CtaSectionProps = SectionBaseProps & {
  copy: Site["blocks"]["cta"];
  externalLabel: string;
};

export function CtaSection({ id, tone, copy, externalLabel }: CtaSectionProps) {
  return (
    <Section id={id} tone={tone} size="sm">
      <CtaBand
        title={copy.title}
        subtitle={copy.subtitle}
        primary={copy.primary}
        secondary={copy.secondary}
        externalLabel={externalLabel}
      />
    </Section>
  );
}
