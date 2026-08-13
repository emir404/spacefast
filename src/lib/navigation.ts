import { siteConfig } from "@/lib/site";

/**
 * Navigation is data, not markup — the header and footer both render from here
 * so a link is never added in one place and forgotten in the other.
 */
export const navigation = {
  main: [
    { label: "Features", href: "#features" },
    { label: "FAQ", href: "#faq" },
  ],
  /**
   * The three outbound links in the footer's row. `icon` names a mark rather
   * than holding a component so this file stays plain data, importable from
   * anywhere; the footer maps the name to the drawing.
   */
  social: [
    { label: "X (formerly Twitter)", href: siteConfig.links.x, icon: "x" },
    { label: "GitHub", href: siteConfig.links.github, icon: "github" },
    { label: "Reddit", href: siteConfig.links.reddit, icon: "reddit" },
  ],
  footer: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
  ],
} as const;

export type NavItem = (typeof navigation.main)[number];
export type SocialItem = (typeof navigation.social)[number];
