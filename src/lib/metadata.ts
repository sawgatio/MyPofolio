import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { absoluteUrl, getSiteUrl, isPreviewDeployment } from "@/lib/site-url";

export interface PageMetadataInput {
  title: string;
  description: string;
  path: string;
  noindex?: boolean;
  type?: "website" | "article" | "profile";
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
  ogImage?: string;
}

export function buildPageMetadata({
  title,
  description,
  path,
  noindex = false,
  type = "website",
  publishedTime,
  modifiedTime,
  authors,
  ogImage,
}: PageMetadataInput): Metadata {
  const siteUrl = getSiteUrl();
  const canonical = absoluteUrl(path);
  const shouldNoindex = noindex || isPreviewDeployment();
  const imageUrl = ogImage ? absoluteUrl(ogImage) : absoluteUrl("/opengraph-image");

  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    alternates: {
      canonical,
      types: {
        "application/rss+xml": [
          {
            url: absoluteUrl("/feed.xml"),
            title: `${siteConfig.name} — Engineering Notes (RSS)`,
          },
        ],
      },
    },
    robots: shouldNoindex
      ? { index: false, follow: false }
      : { index: true, follow: true },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: siteConfig.name,
      locale: "en_IN",
      type,
      ...(type === "article"
        ? {
            publishedTime,
            modifiedTime,
            authors,
          }
        : {}),
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
  };
}
