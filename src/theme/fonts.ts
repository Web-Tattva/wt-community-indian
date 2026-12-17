import { pairing } from "./font-pairings/heritage";

/**
 * Active font pairing. Swap the import path above to switch pairings:
 *   ./font-pairings/heritage  (default: Eczar + Hind, Devanagari-friendly)
 *   ./font-pairings/festive   (Rozha One + Poppins, Devanagari-friendly)
 *
 * Only the active pairing is imported so next/font does not preload unused fonts.
 */
export const fontBody = pairing.body;
export const fontHeading = pairing.heading;
export const fontVariables = `${fontBody.variable} ${fontHeading.variable}`;
