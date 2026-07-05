/**
 * BRAND CONFIG — single source of truth.
 *
 * To apply your own branding:
 *  1. Drop your files into /public/brand/ (keep the same filenames,
 *     or update the paths below).
 *  2. Update the names/copy here.
 *
 * Every component reads from this file. Nothing else needs to change.
 * Only use assets you own or are licensed to use.
 */

export const brand = {
  name: "Atlassian",
  token: "ATL",
  tagline: "Digital infrastructure for the institutional era.",
  logo: "/brand/logo.png", // navigation, footer, loading screen, favicon
  coin: "/brand/coin.png", // hero, token section, CTA artwork
  url: "https://example.com", // set your production domain
  social: {
    x: "#",
    github: "#",
    linkedin: "#",
  },
} as const;
