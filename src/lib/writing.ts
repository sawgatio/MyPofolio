import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { z } from "zod";
import {
  WRITING_CATEGORIES,
  calculateReadingTime,
  extractToc,
  type Article,
  type ArticleMeta,
} from "@/lib/writing-utils";

const isoDateRegex = /^\d{4}-\d{2}-\d{2}$/;

const dateStringSchema = z
  .union([z.string(), z.date()])
  .transform((val) => {
    if (val instanceof Date) {
      return val.toISOString().slice(0, 10);
    }
    return val.trim();
  })
  .refine(
    (val) => isoDateRegex.test(val) && !Number.isNaN(Date.parse(`${val}T00:00:00Z`)),
    {
      message: "Date must be a valid YYYY-MM-DD string.",
    }
  );

export const ArticleFrontmatterSchema = z.object({
  title: z.string().trim().min(3, "Title must be at least 3 characters."),
  description: z.string().trim().min(10, "Description must be at least 10 characters."),
  date: dateStringSchema,
  updated: dateStringSchema.optional(),
  category: z.enum(WRITING_CATEGORIES),
  tags: z.array(z.string().trim().min(1)).default([]),
  published: z.boolean(),
  readingTime: z.number().int().positive().optional(),
});

export type ValidatedFrontmatter = z.infer<typeof ArticleFrontmatterSchema>;

export const DEFAULT_WRITING_DIR = path.join(process.cwd(), "content", "writing");

export function parseArticleSource(
  source: string,
  slug: string,
  sourcePath: string
): Article {
  const { data, content } = matter(source);
  const parsed = ArticleFrontmatterSchema.safeParse(data);

  if (!parsed.success) {
    const details = parsed.error.issues
      .map((issue) => `${issue.path.join(".") || "frontmatter"}: ${issue.message}`)
      .join("; ");
    throw new Error(`Invalid frontmatter in ${sourcePath}: ${details}`);
  }

  const fm = parsed.data;
  const readingTime = fm.readingTime ?? calculateReadingTime(content);

  return {
    slug,
    title: fm.title,
    description: fm.description,
    date: fm.date,
    updated: fm.updated,
    category: fm.category,
    tags: fm.tags,
    published: fm.published,
    readingTime,
    body: content,
    toc: extractToc(content),
  };
}

function collectMdxFiles(rootDir: string): string[] {
  if (!fs.existsSync(rootDir)) {
    return [];
  }

  const files: string[] = [];
  const entries = fs.readdirSync(rootDir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(rootDir, entry.name);
    if (entry.isDirectory()) {
      files.push(...collectMdxFiles(fullPath));
    } else if (entry.isFile() && entry.name.endsWith(".mdx")) {
      files.push(fullPath);
    }
  }
  return files;
}

export function loadAllArticles(options?: {
  rootDir?: string;
  includeDrafts?: boolean;
}): Article[] {
  const rootDir = options?.rootDir ?? DEFAULT_WRITING_DIR;
  const includeDrafts = options?.includeDrafts ?? false;
  const files = collectMdxFiles(rootDir);
  const seenSlugs = new Set<string>();
  const articles: Article[] = [];

  for (const filePath of files) {
    const slug = path.basename(filePath, ".mdx");
    if (seenSlugs.has(slug)) {
      throw new Error(`Duplicate article slug "${slug}" found at ${filePath}`);
    }
    seenSlugs.add(slug);

    const raw = fs.readFileSync(filePath, "utf8");
    const article = parseArticleSource(raw, slug, filePath);

    if (includeDrafts || article.published) {
      articles.push(article);
    }
  }

  return articles.sort((a, b) => b.date.localeCompare(a.date));
}

export function getPublishedArticles(rootDir = DEFAULT_WRITING_DIR): ArticleMeta[] {
  return loadAllArticles({ rootDir, includeDrafts: false }).map((article) => ({
    slug: article.slug,
    title: article.title,
    description: article.description,
    date: article.date,
    updated: article.updated,
    category: article.category,
    tags: article.tags,
    published: article.published,
    readingTime: article.readingTime,
  }));
}

export function getPublishedArticleBySlug(
  slug: string,
  rootDir = DEFAULT_WRITING_DIR
): Article | undefined {
  return loadAllArticles({ rootDir, includeDrafts: false }).find(
    (article) => article.slug === slug
  );
}
