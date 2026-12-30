"use client";

import { Search } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { buttonClasses } from "@/components/ui/Button";
import {
  WRITING_CATEGORIES,
  filterArticles,
  formatArticleDate,
  type ArticleMeta,
} from "@/lib/writing-utils";

export function WritingExplorer({ articles }: { articles: ArticleMeta[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("All");

  const filtered = useMemo(
    () => filterArticles(articles, { query, category }),
    [articles, query, category]
  );

  if (articles.length === 0) {
    return (
      <div className="border-border bg-bg-subtle/60 mt-10 rounded-md border border-dashed px-6 py-14 sm:px-10 sm:py-16">
        <p className="text-accent font-mono text-xs tracking-wider uppercase">
          Publication ready · 0 published
        </p>
        <h2 className="font-display text-fg mt-3 text-3xl sm:text-4xl">
          First engineering notes are in draft.
        </h2>
        <p className="text-fg-secondary mt-4 max-w-[60ch] text-base leading-relaxed">
          This publication avoids placeholder posts. Every note added to{" "}
          <code className="text-fg font-mono text-sm">
            content/writing/&lt;category&gt;/&lt;slug&gt;.mdx
          </code>{" "}
          with <code className="text-fg font-mono text-sm">published: true</code>{" "}
          appears here automatically, joins the sitemap, and publishes to{" "}
          <Link href="/feed.xml" className="editorial-link text-fg">
            /feed.xml
          </Link>
          .
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link
            href="/work"
            className={buttonClasses({ variant: "primary", size: "sm" })}
          >
            Read case studies
          </Link>
          <Link
            href="/feed.xml"
            className={buttonClasses({ variant: "secondary", size: "sm" })}
          >
            Subscribe via RSS
          </Link>
        </div>
      </div>
    );
  }

  const availableCategories = [
    "All",
    ...WRITING_CATEGORIES.filter((cat) => articles.some((a) => a.category === cat)),
  ];

  return (
    <div className="mt-10 space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full max-w-sm">
          <Search
            className="text-fg-muted pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2"
            aria-hidden="true"
          />
          <label htmlFor="writing-search" className="sr-only">
            Search engineering notes
          </label>
          <input
            id="writing-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by title, tag, or topic..."
            className="border-border-strong bg-bg-elevated text-fg placeholder:text-fg-muted focus:border-accent h-10 w-full rounded-md border pr-3 pl-9 text-sm outline-none"
          />
        </div>

        <div
          className="flex flex-wrap gap-1.5"
          role="group"
          aria-label="Filter notes by category"
        >
          {availableCategories.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                aria-pressed={active}
                className={
                  active
                    ? "bg-fg text-bg border-fg cursor-pointer rounded-sm border px-2.5 py-1 font-mono text-xs transition-colors"
                    : "border-border text-fg-muted hover:text-fg hover:border-border-strong cursor-pointer rounded-sm border bg-transparent px-2.5 py-1 font-mono text-xs transition-colors"
                }
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="border-border rounded-md border border-dashed px-6 py-10 text-center">
          <p className="text-fg text-sm font-medium">No matching notes found.</p>
          <p className="text-fg-muted mt-1 text-sm">
            Try clearing your search term or switching category.
          </p>
        </div>
      ) : (
        <ul className="divide-border border-border divide-y border-t border-b">
          {filtered.map((article) => (
            <li key={article.slug} className="py-7">
              <article className="grid grid-cols-1 gap-4 sm:grid-cols-[150px_1fr] sm:gap-8">
                <div className="text-fg-muted space-y-1 font-mono text-xs tabular-nums">
                  <time dateTime={article.date}>{formatArticleDate(article.date)}</time>
                  <p>{article.readingTime} min read</p>
                </div>

                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="outline">{article.category}</Badge>
                  </div>
                  <h2 className="font-display text-fg text-3xl leading-[1.12] font-normal">
                    <Link
                      href={`/writing/${article.slug}`}
                      className="hover:text-accent transition-colors"
                    >
                      {article.title}
                    </Link>
                  </h2>
                  <p className="text-fg-secondary max-w-[62ch] text-sm leading-relaxed sm:text-base">
                    {article.description}
                  </p>
                  {article.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {article.tags.map((tag) => (
                        <Badge key={tag}>#{tag}</Badge>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
