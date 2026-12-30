import { siteConfig } from "@/config/site";
import { absoluteUrl, getSiteUrl } from "@/lib/site-url";

export type JsonLdObject = Record<string, unknown>;

export function buildPersonJsonLd(): JsonLdObject {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.name,
    url: siteUrl,
    jobTitle: siteConfig.role,
    email: `mailto:${siteConfig.contact.email}`,
    address: {
      "@type": "PostalAddress",
      addressCountry: "IN",
    },
    sameAs: [...siteConfig.sameAs],
    knowsAbout: [
      "Backend Engineering",
      "PostgreSQL Transactions",
      "Concurrency Control",
      "Idempotency",
      "Applied AI",
      "Retrieval-Augmented Generation",
      "Retrieval Evaluation",
    ],
  };
}

export function buildWebSiteJsonLd(): JsonLdObject {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteUrl,
    description: siteConfig.seo.home.description,
    author: {
      "@type": "Person",
      name: siteConfig.name,
      url: siteUrl,
    },
  };
}

export function buildProfilePageJsonLd(): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    name: siteConfig.seo.about.title,
    url: absoluteUrl("/about"),
    description: siteConfig.seo.about.description,
    mainEntity: {
      "@type": "Person",
      name: siteConfig.name,
      url: getSiteUrl(),
      jobTitle: siteConfig.role,
      sameAs: [...siteConfig.sameAs],
    },
  };
}

export function buildTechArticleJsonLd(input: {
  title: string;
  description: string;
  path: string;
  keywords: string[];
  codeRepository?: string;
}): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: input.title,
    description: input.description,
    url: absoluteUrl(input.path),
    mainEntityOfPage: absoluteUrl(input.path),
    author: {
      "@type": "Person",
      name: siteConfig.name,
      url: getSiteUrl(),
    },
    keywords: input.keywords.join(", "),
    ...(input.codeRepository ? { isBasedOn: input.codeRepository } : {}),
  };
}

export function buildBlogPostingJsonLd(input: {
  title: string;
  description: string;
  path: string;
  datePublished: string;
  dateModified?: string;
  tags: string[];
}): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: input.title,
    description: input.description,
    url: absoluteUrl(input.path),
    mainEntityOfPage: absoluteUrl(input.path),
    datePublished: input.datePublished,
    dateModified: input.dateModified ?? input.datePublished,
    author: {
      "@type": "Person",
      name: siteConfig.name,
      url: getSiteUrl(),
    },
    keywords: input.tags.join(", "),
  };
}

export function buildBreadcrumbJsonLd(
  items: Array<{ name: string; path: string }>
): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function serializeJsonLd(data: JsonLdObject | JsonLdObject[]): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
