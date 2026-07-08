import type { Metadata } from "next";

export const SITE_URL = "https://risepiks.com";
export const SITE_NAME = "RisePiks";
export const DEFAULT_OG_IMAGE = "/pricing_card_stack_1769028988393.png";

export function absoluteUrl(path: string): string {
  return new URL(path, SITE_URL).toString();
}

interface BuildMetadataOptions {
  /**
   * Page-specific title WITHOUT the "| RisePiks" suffix — the root layout's
   * `title.template` appends it automatically for the <title> tag. This
   * function adds the suffix itself for openGraph/twitter titles, since
   * those fields do not inherit the Next.js title template.
   */
  title: string;
  description: string;
  path: string;
  image?: string;
  noindex?: boolean;
  type?: "website" | "article";
}

/**
 * Shared page-metadata builder. Every page.tsx / generateMetadata should route
 * through this so canonical, OG, and Twitter fields never drift out of sync.
 */
export function buildMetadata({
  title,
  description,
  path,
  image = DEFAULT_OG_IMAGE,
  noindex = false,
  type = "website",
}: BuildMetadataOptions): Metadata {
  const url = absoluteUrl(path);
  const imageUrl = absoluteUrl(image);
  const fullTitle = `${title} | ${SITE_NAME}`;

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    robots: noindex
      ? { index: false, follow: true }
      : { index: true, follow: true },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: SITE_NAME,
      images: [{ url: imageUrl }],
      type,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [imageUrl],
    },
  };
}