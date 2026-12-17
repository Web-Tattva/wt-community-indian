"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

import { MandalaHeroSvg, RangoliSvg } from "./rangoli-svg";

function useStrokeDraw(wrapRef: React.RefObject<HTMLDivElement | null>, duration = 1.25, stagger = 0.08) {
  useEffect(() => {
    const root = wrapRef.current;
    if (!root) return;
    const paths = Array.from(root.querySelectorAll<SVGGeometryElement>("[data-draw]"));
    if (paths.length === 0) return;

    const ctx = gsap.context(() => {
      paths.forEach((el) => {
        const len = el.getTotalLength();
        gsap.set(el, { strokeDasharray: len, strokeDashoffset: len });
      });
      gsap.to(paths, {
        strokeDashoffset: 0,
        duration,
        stagger,
        ease: "power2.out",
      });
    }, root);

    return () => ctx.revert();
  }, [wrapRef, duration, stagger]);
}

export function RangoliDraw({ label }: { label?: string }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  useStrokeDraw(wrapRef, 1.25, 0.08);
  return (
    <div ref={wrapRef} aria-label={label} className="flex items-center justify-center">
      <RangoliSvg />
    </div>
  );
}

export function MandalaHeroDraw({ label, className = "" }: { label?: string; className?: string }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  useStrokeDraw(wrapRef, 1.4, 0.025);
  return (
    <div ref={wrapRef} aria-label={label} className="flex items-center justify-center">
      <MandalaHeroSvg className={className} />
    </div>
  );
}
