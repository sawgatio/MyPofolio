import type { MetadataRoute } from "next";
import { absoluteUrl, isPreviewDeployment } from "@/lib/site-url";
import { getPublishedArticles } from "@/lib/writing";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  if (isPreviewDeployment()) {
    return [];
  }

  const published = getPublishedArticles();

  const staticRoutes: Array<{
    path: string;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
    priority: number;
  }> = [
    { path: "/", changeFrequency: "monthly", priority: 1.0 },
    { path: "/work", changeFrequency: "monthly", priority: 0.9 },
    { path: "/work/last-write", changeFrequency: "monthly", priority: 0.9 },
    { path: "/work/speclens", changeFrequency: "monthly", priority: 0.9 },
    ...(published.length > 0
      ? [{ path: "/writing", changeFrequency: "weekly" as const, priority: 0.8 }]
      : []),
    { path: "/about", changeFrequency: "monthly", priority: 0.7 },
    { path: "/now", changeFrequency: "monthly", priority: 0.6 },
    { path: "/contact", changeFrequency: "yearly", priority: 0.7 },
  ];

  const articleEntries: MetadataRoute.Sitemap = published.map((article) => ({
    url: absoluteUrl(`/writing/${article.slug}`),
    lastModified: new Date(`${article.updated ?? article.date}T00:00:00Z`),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [
    ...staticRoutes.map((route) => ({
      url: absoluteUrl(route.path),
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    })),
    ...articleEntries,
  ];
}
