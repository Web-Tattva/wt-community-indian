"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export function RangoliSvg({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 420 64"
      fill="none"
      aria-hidden="true"
      className={`h-14 w-full max-w-md text-highlight ${className}`}
    >
      <path
        data-draw
        d="M12 32 H152 M268 32 H408"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <path
        data-draw
        d="M44 32 C62 18, 86 18, 104 32 C86 46, 62 46, 44 32 Z"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path
        data-draw
        d="M316 32 C334 18, 358 18, 376 32 C358 46, 334 46, 316 32 Z"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <circle data-draw cx="210" cy="32" r="24" stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 3" />
      <circle data-draw cx="210" cy="32" r="14" stroke="currentColor" strokeWidth="1.3" />
      <path
        data-draw
        d="M210 6 L216 24 L236 32 L216 40 L210 58 L204 40 L184 32 L204 24 Z"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <path
        data-draw
        d="M192 14 L210 26 L228 14 L216 32 L228 50 L210 38 L192 50 L204 32 Z"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <circle cx="210" cy="32" r="3.5" fill="currentColor" />
      <circle cx="164" cy="32" r="2.2" fill="currentColor" />
      <circle cx="256" cy="32" r="2.2" fill="currentColor" />
    </svg>
  );
}

/**
 * Sacred 12-petal temple lotus mandala for the hero background/ornament.
 * Designed for crisp static rendering and GSAP stroke-dashoffset line-draw.
 */
export function MandalaHeroSvg({ className = "" }: { className?: string }) {
  const petals = Array.from({ length: 12 }, (_, i) => i * 30);
  const outerPetals = Array.from({ length: 16 }, (_, i) => i * 22.5);
  return (
    <svg
      viewBox="0 0 360 360"
      fill="none"
      aria-hidden="true"
      className={`text-highlight ${className}`}
    >
      <circle data-draw cx="180" cy="180" r="168" stroke="currentColor" strokeWidth="0.9" strokeDasharray="4 4" />
      <circle data-draw cx="180" cy="180" r="154" stroke="currentColor" strokeWidth="1.1" />
      <circle data-draw cx="180" cy="180" r="118" stroke="currentColor" strokeWidth="1.1" />
      <circle data-draw cx="180" cy="180" r="78" stroke="currentColor" strokeWidth="1.2" />
      <circle data-draw cx="180" cy="180" r="40" stroke="currentColor" strokeWidth="1.3" />
      {outerPetals.map((deg) => (
        <path
          key={`o-${deg}`}
          data-draw
          transform={`rotate(${deg} 180 180)`}
          d="M180 26 C192 44, 194 58, 180 62 C166 58, 168 44, 180 26 Z"
          stroke="currentColor"
          strokeWidth="1"
        />
      ))}
      {petals.map((deg) => (
        <path
          key={`m-${deg}`}
          data-draw
          transform={`rotate(${deg} 180 180)`}
          d="M180 62 C196 86, 196 106, 180 116 C164 106, 164 86, 180 62 Z"
          stroke="currentColor"
          strokeWidth="1.15"
        />
      ))}
      {petals.map((deg) => (
        <path
          key={`i-${deg}`}
          data-draw
          transform={`rotate(${deg + 15} 180 180)`}
          d="M180 104 L188 134 L180 144 L172 134 Z"
          stroke="currentColor"
          strokeWidth="1"
        />
      ))}
      <path
        data-draw
        d="M180 142 L192 168 L218 180 L192 192 L180 218 L168 192 L142 180 L168 168 Z"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <circle cx="180" cy="180" r="8" stroke="currentColor" strokeWidth="1.3" />
      <circle cx="180" cy="180" r="3.5" fill="currentColor" />
    </svg>
  );
}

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
