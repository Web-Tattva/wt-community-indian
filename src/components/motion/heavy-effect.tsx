"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState, type ReactNode } from "react";

import { useMotionSettings } from "./motion-provider";

const EFFECTS = {
  rangoli: dynamic(() => import("./effects/rangoli-draw").then((m) => m.RangoliDraw), { ssr: false }),
  mandalaHero: dynamic(() => import("./effects/rangoli-draw").then((m) => m.MandalaHeroDraw), { ssr: false }),
};

type EffectProps = {
  rangoli: { label?: string };
  mandalaHero: { label?: string; className?: string };
};

type HeavyEffectProps<K extends keyof typeof EFFECTS> = {
  effect: K;
  props: EffectProps[K];
  poster: ReactNode;
  className?: string;
};

/**
 * Gate for heavy effects (GSAP SVG line-draw, video, 3D...).
 * Renders the static poster/SVG first; loads the effect chunk only when
 * lite is false, reduced-motion is off, saveData is off, and near viewport.
 */
export function HeavyEffect<K extends keyof typeof EFFECTS>({
  effect,
  props,
  poster,
  className,
}: HeavyEffectProps<K>) {
  const { lite } = useMotionSettings();
  const ref = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (lite) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (connection?.saveData) return;
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setEnabled(true);
          observer.disconnect();
        }
      },
      { rootMargin: "150px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [lite]);

  const Effect = EFFECTS[effect] as React.ComponentType<EffectProps[K]>;
  return (
    <div ref={ref} className={className} style={{ position: "relative" }}>
      {enabled ? <Effect {...props} /> : poster}
    </div>
  );
}
