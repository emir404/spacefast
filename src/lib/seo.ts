import type { Metadata } from "next";
import { absoluteUrl, siteConfig } from "@/lib/site";

type CreateMetadataInput = {
  title?: string;
  description?: string;
  /** Route-relative path, e.g. "/pricing". Drives the canonical URL. */
  path?: string;
  /**
   * Override the share image. Leave unset and Next fills `og:image` from the
   * nearest `opengraph-image` file convention, cache-busting hash included.
   */
  image?: string;
  noIndex?: boolean;
};

/**
 * Builds a complete `Metadata` object — canonical, Open Graph, and Twitter tags
 * included — so no page has to remember the full set. Call it from any page's
 * `export const metadata`.
 */
export function createMetadata({
  title,
  description = siteConfig.description,
  path = "/",
  image,
  noIndex = false,
}: CreateMetadataInput = {}): Metadata {
  const resolvedTitle = title
    ? `${title} — ${siteConfig.name}`
    : siteConfig.title;
  const url = absoluteUrl(path);

  return {
    metadataBase: new URL(siteConfig.url),
    title: resolvedTitle,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      title: resolvedTitle,
      description,
      url,
      ...(image ? { images: [{ url: image }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedTitle,
      description,
      ...(image ? { images: [image] } : {}),
    },
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
          },
        },
  };
}
