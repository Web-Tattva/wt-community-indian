import { Eczar, Hind } from "next/font/google";

/**
 * "heritage": Eczar headings + Hind body (both support Devanagari + Latin).
 * Best for heritage saree houses, handicrafts, jewellery, bookstores.
 */
const body = Hind({
  subsets: ["latin", "devanagari"],
  display: "swap",
  weight: ["400", "600", "700"],
  // Devanagari faces load on demand (unicode-range); preloading all subsets and weights hurt mobile LCP.
  preload: false,
  variable: "--wt-font-body",
});

const heading = Eczar({
  subsets: ["latin", "devanagari"],
  display: "swap",
  weight: ["700"],
  preload: false,
  variable: "--wt-font-heading",
});

export const pairing = { name: "heritage", body, heading } as const;
