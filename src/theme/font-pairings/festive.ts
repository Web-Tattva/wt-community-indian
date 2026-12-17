import { Poppins, Rozha_One } from "next/font/google";

/**
 * "festive": Rozha One display headings + Poppins body (both support Devanagari + Latin).
 * Best for festive boutiques, sweet/mithai shops, invitation designers, gift shops.
 */
const body = Poppins({
  subsets: ["latin", "devanagari"],
  preload: false,
  display: "swap",
  weight: ["400", "500", "600", "700"],
  variable: "--wt-font-body",
});

const heading = Rozha_One({
  subsets: ["latin", "devanagari"],
  preload: false,
  display: "swap",
  weight: ["400"],
  variable: "--wt-font-heading",
});

export const pairing = { name: "festive", body, heading } as const;
