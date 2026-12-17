import { ChevronRight } from "lucide-react";

import { Section, SectionHeading } from "@/components/primitives";
import type { Faq } from "@/lib/schema";

import type { SectionWithCopyProps } from "./types";

type FaqSectionProps = SectionWithCopyProps & {
  faqs: Faq[];
};

/** Native <details> accordion: zero JS overhead, accessible keyboard & screen-reader behaviour. */
export function FaqSection({ id, tone, copy, faqs }: FaqSectionProps) {
  if (faqs.length === 0) return null;

  return (
    <Section id={id} tone={tone}>
      <SectionHeading
        id={`${id}-heading`}
        eyebrow={copy.eyebrow}
        title={copy.title}
        subtitle={copy.subtitle}
      />
      <div className="mt-8 space-y-3">
        {faqs.map((faq) => (
          <details
            key={faq.question}
            className="group rounded-xl border bg-card px-5 py-4 shadow-sm"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-heading text-base font-semibold text-card-foreground">
              <span>{faq.question}</span>
              <ChevronRight
                className="size-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-90"
                aria-hidden="true"
              />
            </summary>
            <p className="mt-3 border-t pt-3 text-sm leading-relaxed text-muted-foreground">
              {faq.answer}
            </p>
          </details>
        ))}
      </div>
    </Section>
  );
}
