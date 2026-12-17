import { Eczar, Hind } from "next/font/google";

/**
 * "heritage": Eczar headings + Hind body (both support Devanagari + Latin).
 * Best for heritage saree houses, handicrafts, jewellery, bookstores.
 */
const body = Hind({
  subsets: ["latin", "devanagari"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
  variable: "--wt-font-body",
});

const heading = Eczar({
  subsets: ["latin", "devanagari"],
  display: "swap",
  weight: ["600", "700", "800"],
  variable: "--wt-font-heading",
});

export const pairing = { name: "heritage", body, heading } as const;
