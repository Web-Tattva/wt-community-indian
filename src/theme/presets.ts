/**
 * Names of the colour presets for Indian Traditional retail stores.
 * Plain strings only (no imports), so src/lib/schema.ts can validate
 * site.json `theme.colorPreset` without pulling theme code into client bundles.
 */
export const COLOR_PRESET_NAMES = ["sindoor", "peacock", "saffron"] as const;
export type ColorPresetName = (typeof COLOR_PRESET_NAMES)[number];
