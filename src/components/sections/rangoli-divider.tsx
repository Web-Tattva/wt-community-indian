import { Container } from "@/components/primitives";
import { HeavyEffect } from "@/components/motion/heavy-effect";
import { RangoliSvg } from "@/components/motion/effects/rangoli-draw";
import type { SectionBaseProps } from "./types";

export function RangoliDivider({ tone = "default", id }: SectionBaseProps) {
  return (
    <div
      id={id}
      data-tone={tone}
      className={tone === "surface" ? "bg-surface py-6" : "bg-background py-6"}
    >
      <Container className="flex justify-center">
        <HeavyEffect
          effect="rangoli"
          props={{}}
          poster={
            <div className="flex items-center justify-center">
              <RangoliSvg />
            </div>
          }
        />
      </Container>
    </div>
  );
}
