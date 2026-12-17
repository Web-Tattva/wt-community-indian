import type { SectionCopy } from "@/lib/schema";

export type SectionTone = "default" | "surface";

export type SectionBaseProps = {
  id: string;
  tone?: SectionTone;
};

export type SectionWithCopyProps = SectionBaseProps & {
  copy: SectionCopy;
};
