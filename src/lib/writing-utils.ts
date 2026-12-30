export const WRITING_CATEGORIES = [
  "Backend Engineering",
  "Applied AI",
  "System Design",
  "Engineering Notes",
  "Open Source",
  "Build Logs",
] as const;

export type WritingCategory = (typeof WRITING_CATEGORIES)[number];

export interface ArticleMeta {
  slug: string;
  title: string;
  description: string;
  date: string;
  updated?: string;
  category: WritingCategory;
  tags: string[];
  published: boolean;
  readingTime: number;
}

export interface TocHeading {
  depth: 2 | 3;
  text: string;
  id: string;
}

export interface Article extends ArticleMeta {
  body: string;
  toc: TocHeading[];
}

export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[`*_~]/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

export function calculateReadingTime(markdown: string, wordsPerMinute = 200): number {
  const withoutCode = markdown.replace(/```[\s\S]*?```/g, (block) => {
    const codeWords = block.split(/\s+/).filter(Boolean).length;
    return ` ${"word ".repeat(Math.ceil(codeWords * 0.5))} `;
  });
  const plainText = withoutCode
    .replace(/`[^`]*`/g, " code ")
    .replace(/[#>*_~\-[\]()!]/g, " ");
  const words = plainText.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / wordsPerMinute));
}

export function extractToc(markdown: string): TocHeading[] {
  const headings: TocHeading[] = [];
  const counts = new Map<string, number>();
  let inFence = false;

  for (const rawLine of markdown.split(/\r?\n/)) {
    const trimmed = rawLine.trim();
    if (trimmed.startsWith("```") || trimmed.startsWith("~~~")) {
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;

    const match = /^(#{2,3})\s+(.+?)\s*$/.exec(rawLine);
    if (!match || !match[1] || !match[2]) continue;

    const depth = match[1].length as 2 | 3;
    const text = match[2].replace(/\s+#+$/, "").trim();
    const baseId = slugifyHeading(text);
    const seen = counts.get(baseId) ?? 0;
    counts.set(baseId, seen + 1);
    const id = seen === 0 ? baseId : `${baseId}-${seen}`;
    headings.push({ depth, text, id });
  }

  return headings;
}

export function formatArticleDate(isoDate: string): string {
  const parsed = new Date(`${isoDate}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) {
    return isoDate;
  }
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(parsed);
}

export function filterArticles(
  articles: ArticleMeta[],
  options: { query?: string; category?: string }
): ArticleMeta[] {
  const normalizedQuery = (options.query ?? "").trim().toLowerCase();
  const selectedCategory = (options.category ?? "").trim();

  return articles.filter((article) => {
    if (selectedCategory && selectedCategory !== "All") {
      if (article.category !== selectedCategory) return false;
    }

    if (!normalizedQuery) return true;

    const haystack = [
      article.title,
      article.description,
      article.category,
      ...article.tags,
    ]
      .join(" ")
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });
}

export function getRelatedArticles(
  current: ArticleMeta,
  candidates: ArticleMeta[],
  limit = 3
): ArticleMeta[] {
  const currentTags = new Set(current.tags.map((t) => t.toLowerCase()));

  return candidates
    .filter((item) => item.slug !== current.slug)
    .map((item) => {
      let score = item.category === current.category ? 3 : 0;
      for (const tag of item.tags) {
        if (currentTags.has(tag.toLowerCase())) score += 2;
      }
      return { item, score };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      return b.item.date.localeCompare(a.item.date);
    })
    .slice(0, limit)
    .map((entry) => entry.item);
}

