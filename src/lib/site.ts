/**
 * Single source of truth for anything that describes the site itself.
 * Metadata, sitemap, robots, and structured data all read from here, so
 * copy changes happen in one place.
 */
export const siteConfig = {
  name: "Spacefast",
  // Placeholder tagline — replace when the positioning copy is written.
  title: "Spacefast",
  description: "Spacefast landing page.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://spacefast.com",
  locale: "en_US",
  links: {
    // The three communities the footer links out to. These are placeholders
    // pointing at the handles the accounts will use — the same convention the
    // rest of the site follows for /docs, /privacy and /terms. Confirm them
    // before launch.
    x: "https://x.com/spacefast",
    github: "https://github.com/spacefast",
    reddit: "https://reddit.com/r/spacefast",
  },
} as const;

export type SiteConfig = typeof siteConfig;

/** Absolute URL helper — required for OG tags, sitemap, and canonical links. */
export function absoluteUrl(path = "/") {
  return new URL(path, siteConfig.url).toString();
}
