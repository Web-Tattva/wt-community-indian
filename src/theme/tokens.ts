/**
 * Design tokens: the single source of the visual identity.
 *
 * tokensToCss() turns these into CSS custom properties (:root and .dark) that are
 * inlined in <head> by the root layout. Tailwind utilities (bg-primary, rounded-lg,
 * shadow-md, font-heading, py-section, max-w-site...) read those variables via
 * the @theme block in src/app/globals.css.
 *
 * Colours use OKLCH. Keep foreground/background pairs at WCAG AA contrast (4.5:1).
 */
import type { ColorPresetName } from "./presets";

type ColorScale = {
  background: string;
  foreground: string;
  card: string;
  "card-foreground": string;
  popover: string;
  "popover-foreground": string;
  primary: string;
  "primary-foreground": string;
  secondary: string;
  "secondary-foreground": string;
  muted: string;
  "muted-foreground": string;
  accent: string;
  "accent-foreground": string;
  destructive: string;
  "destructive-foreground": string;
  success: string;
  border: string;
  input: string;
  ring: string;
  /** Brand highlight used for eyebrows, stars, gold zari & mandala accents. */
  highlight: string;
  /** Subtle tinted surface for alternating sections. */
  surface: string;
  /** WhatsApp button background + text/icon colour (4.5:1 contrast). */
  whatsapp: string;
  "whatsapp-foreground": string;
};

export type Tokens = {
  colors: { light: ColorScale; dark: ColorScale };
  radius: string;
  shadow: { light: Record<"sm" | "md" | "lg", string>; dark: Record<"sm" | "md" | "lg", string> };
  spacing: {
    unit: string;
    section: string;
    sectionSm: string;
    container: string;
    gutter: string;
    header: string;
  };
  /** Social share image colours (hex/rgb only: the OG renderer has no oklch support). */
  og: { from: string; to: string; text: string };
  motion: {
    durationFast: string;
    durationBase: string;
    easing: string;
  };
};

export const tokens: Tokens = {
  colors: {
    light: {
      background: "oklch(0.992 0.006 82)",
      foreground: "oklch(0.22 0.03 28)",
      card: "oklch(1 0.003 82)",
      "card-foreground": "oklch(0.22 0.03 28)",
      popover: "oklch(1 0.003 82)",
      "popover-foreground": "oklch(0.22 0.03 28)",
      primary: "oklch(0.45 0.18 22)",
      "primary-foreground": "oklch(0.99 0.005 82)",
      secondary: "oklch(0.955 0.018 76)",
      "secondary-foreground": "oklch(0.28 0.04 30)",
      muted: "oklch(0.962 0.012 78)",
      "muted-foreground": "oklch(0.46 0.03 35)",
      accent: "oklch(0.945 0.035 76)",
      "accent-foreground": "oklch(0.28 0.05 28)",
      destructive: "oklch(0.52 0.21 27)",
      "destructive-foreground": "oklch(0.99 0 0)",
      success: "oklch(0.48 0.13 152)",
      border: "oklch(0.89 0.02 72)",
      input: "oklch(0.86 0.024 72)",
      ring: "oklch(0.52 0.17 24)",
      highlight: "oklch(0.64 0.14 74)",
      surface: "oklch(0.968 0.014 78)",
      whatsapp: "oklch(0.47 0.13 150)",
      "whatsapp-foreground": "oklch(1 0 0)",
    },
    dark: {
      background: "oklch(0.16 0.02 28)",
      foreground: "oklch(0.96 0.008 78)",
      card: "oklch(0.205 0.024 28)",
      "card-foreground": "oklch(0.96 0.008 78)",
      popover: "oklch(0.205 0.024 28)",
      "popover-foreground": "oklch(0.96 0.008 78)",
      primary: "oklch(0.70 0.16 26)",
      "primary-foreground": "oklch(0.17 0.03 28)",
      secondary: "oklch(0.26 0.028 32)",
      "secondary-foreground": "oklch(0.96 0.008 78)",
      muted: "oklch(0.24 0.024 30)",
      "muted-foreground": "oklch(0.76 0.02 74)",
      accent: "oklch(0.28 0.038 34)",
      "accent-foreground": "oklch(0.96 0.008 78)",
      destructive: "oklch(0.68 0.19 22)",
      "destructive-foreground": "oklch(0.18 0.03 28)",
      success: "oklch(0.70 0.14 155)",
      border: "oklch(1 0.02 74 / 0.12)",
      input: "oklch(1 0.02 74 / 0.18)",
      ring: "oklch(0.70 0.16 26)",
      highlight: "oklch(0.78 0.13 78)",
      surface: "oklch(0.19 0.022 28)",
      whatsapp: "oklch(0.48 0.13 150)",
      "whatsapp-foreground": "oklch(1 0 0)",
    },
  },
  radius: "0.75rem",
  shadow: {
    light: {
      sm: "0 1px 2px 0 oklch(0.22 0.03 28 / 0.06)",
      md: "0 4px 14px -2px oklch(0.22 0.03 28 / 0.09), 0 2px 4px -2px oklch(0.22 0.03 28 / 0.05)",
      lg: "0 18px 40px -8px oklch(0.22 0.03 28 / 0.14), 0 4px 8px -4px oklch(0.22 0.03 28 / 0.06)",
    },
    dark: {
      sm: "0 1px 2px 0 oklch(0 0 0 / 0.32)",
      md: "0 4px 14px -2px oklch(0 0 0 / 0.45)",
      lg: "0 18px 40px -8px oklch(0 0 0 / 0.55)",
    },
  },
  spacing: {
    unit: "0.25rem",
    section: "clamp(3.25rem, 7vw, 5.5rem)",
    sectionSm: "clamp(2.25rem, 5vw, 3.75rem)",
    container: "78rem",
    gutter: "clamp(1rem, 4vw, 2rem)",
    header: "4.25rem",
  },
  og: { from: "#7c1d23", to: "#b45309", text: "#fffbeb" },
  motion: {
    durationFast: "150ms",
    durationBase: "320ms",
    easing: "cubic-bezier(0.22, 1, 0.36, 1)",
  },
};

type PresetOverride = {
  light: Partial<ColorScale>;
  dark: Partial<ColorScale>;
  og: Tokens["og"];
};

/**
 * Three Indian Traditional festive presets.
 * Switch in content/site.json -> theme.colorPreset.
 */
export const COLOR_PRESETS: Record<ColorPresetName, PresetOverride> = {
  sindoor: {
    light: {},
    dark: {},
    og: tokens.og,
  },
  peacock: {
    light: {
      primary: "oklch(0.41 0.11 196)",
      "primary-foreground": "oklch(0.99 0.005 82)",
      ring: "oklch(0.48 0.11 196)",
      accent: "oklch(0.94 0.025 190)",
      "accent-foreground": "oklch(0.24 0.05 196)",
      highlight: "oklch(0.63 0.14 76)",
    },
    dark: {
      primary: "oklch(0.72 0.11 196)",
      "primary-foreground": "oklch(0.16 0.03 196)",
      ring: "oklch(0.72 0.11 196)",
      accent: "oklch(0.28 0.04 196)",
      "accent-foreground": "oklch(0.96 0.008 78)",
      highlight: "oklch(0.78 0.13 78)",
    },
    og: { from: "#0f4c5c", to: "#b45309", text: "#fffbeb" },
  },
  saffron: {
    light: {
      primary: "oklch(0.52 0.17 48)",
      "primary-foreground": "oklch(0.99 0.005 82)",
      ring: "oklch(0.56 0.17 48)",
      accent: "oklch(0.95 0.04 68)",
      "accent-foreground": "oklch(0.28 0.06 38)",
      highlight: "oklch(0.44 0.15 20)",
    },
    dark: {
      primary: "oklch(0.74 0.15 58)",
      "primary-foreground": "oklch(0.17 0.03 28)",
      ring: "oklch(0.74 0.15 58)",
      accent: "oklch(0.29 0.045 45)",
      "accent-foreground": "oklch(0.96 0.008 78)",
      highlight: "oklch(0.72 0.14 25)",
    },
    og: { from: "#9a3412", to: "#7c1d23", text: "#fffbeb" },
  },
};

export function resolveTokens(preset: ColorPresetName = "sindoor"): Tokens {
  const p = COLOR_PRESETS[preset] ?? COLOR_PRESETS.sindoor;
  return {
    ...tokens,
    colors: {
      light: { ...tokens.colors.light, ...p.light },
      dark: { ...tokens.colors.dark, ...p.dark },
    },
    og: p.og,
  };
}

function declarations(vars: Record<string, string>): string {
  return Object.entries(vars)
    .map(([name, value]) => `--${name}:${value};`)
    .join("");
}

/** Serialise tokens to CSS custom properties for :root (light) and .dark. */
export function tokensToCss(preset: ColorPresetName = "sindoor"): string {
  const t = resolveTokens(preset);
  const shared = {
    radius: t.radius,
    "wt-spacing": t.spacing.unit,
    "wt-section": t.spacing.section,
    "wt-section-sm": t.spacing.sectionSm,
    "wt-container": t.spacing.container,
    "wt-gutter": t.spacing.gutter,
    "wt-header": t.spacing.header,
    "wt-duration-fast": t.motion.durationFast,
    "wt-duration-base": t.motion.durationBase,
    "wt-easing": t.motion.easing,
  };
  const shadows = (s: Tokens["shadow"]["light"]) => ({
    "wt-shadow-sm": s.sm,
    "wt-shadow-md": s.md,
    "wt-shadow-lg": s.lg,
  });

  return (
    `:root{color-scheme:light;${declarations({ ...shared, ...t.colors.light, ...shadows(t.shadow.light) })}}` +
    `.dark{color-scheme:dark;${declarations({ ...t.colors.dark, ...shadows(t.shadow.dark) })}}`
  );
}
