import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { JsonLd } from "@/components/ui/JsonLd";
import { MdxContent } from "@/components/writing/MdxContent";
import { ReadingProgress } from "@/components/writing/ReadingProgress";
import { siteConfig } from "@/config/site";
import { buildBlogPostingJsonLd, buildBreadcrumbJsonLd } from "@/lib/json-ld";
import { buildPageMetadata } from "@/lib/metadata";
import { getPublishedArticleBySlug, getPublishedArticles } from "@/lib/writing";
import { formatArticleDate, getRelatedArticles } from "@/lib/writing-utils";

export const dynamicParams = false;

export function generateStaticParams() {
  return getPublishedArticles().map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getPublishedArticleBySlug(slug);
  if (!article) {
    return buildPageMetadata({
      title: "Note not found | Sawgat Chhetri",
      description: "Requested engineering note was not found.",
      path: `/writing/${slug}`,
      noindex: true,
    });
  }

  return buildPageMetadata({
    title: `${article.title} | Sawgat Chhetri`,
    description: article.description,
    path: `/writing/${article.slug}`,
    type: "article",
    publishedTime: article.date,
    modifiedTime: article.updated ?? article.date,
    authors: [siteConfig.name],
  });
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getPublishedArticleBySlug(slug);
  if (!article) {
    notFound();
  }

  const allPublished = getPublishedArticles();
  const related = getRelatedArticles(article, allPublished, 3);

  return (
    <>
      <ReadingProgress />
      <JsonLd
        data={[
          buildBlogPostingJsonLd({
            title: article.title,
            description: article.description,
            path: `/writing/${article.slug}`,
            datePublished: article.date,
            dateModified: article.updated,
            tags: article.tags,
          }),
          buildBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Writing", path: "/writing" },
            { name: article.title, path: `/writing/${article.slug}` },
          ]),
        ]}
      />

      <article className="py-12 sm:py-20">
        <Container>
          <div className="mb-10">
            <Link
              href="/writing"
              className="text-fg-muted hover:text-accent inline-flex items-center gap-1.5 font-mono text-xs tracking-wider uppercase transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              All notes
            </Link>
          </div>

          <header className="border-border max-w-3xl border-b pb-10">
            <div className="flex flex-wrap items-center gap-2.5">
              <Badge variant="outline">{article.category}</Badge>
              <span className="text-fg-muted font-mono text-xs tabular-nums">
                <time dateTime={article.date}>{formatArticleDate(article.date)}</time>
              </span>
              <span aria-hidden="true" className="text-border-strong">
                /
              </span>
              <span className="text-fg-muted font-mono text-xs tabular-nums">
                {article.readingTime} min read
              </span>
              {article.updated && (
                <>
                  <span aria-hidden="true" className="text-border-strong">
                    /
                  </span>
                  <span className="text-fg-muted font-mono text-xs">
                    Updated {formatArticleDate(article.updated)}
                  </span>
                </>
              )}
            </div>

            <h1 className="font-display text-fg mt-5 text-4xl leading-[1.06] font-normal tracking-[-0.02em] sm:text-5xl">
              {article.title}
            </h1>
            <p className="text-fg-secondary mt-4 text-lg leading-relaxed">
              {article.description}
            </p>

            {article.tags.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-1.5">
                {article.tags.map((tag) => (
                  <Badge key={tag}>#{tag}</Badge>
                ))}
              </div>
            )}
          </header>

          <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-[220px_1fr] lg:gap-16">
            {article.toc.length > 0 ? (
              <aside className="hidden lg:block">
                <nav aria-label="Table of contents" className="sticky top-24">
                  <p className="text-fg-muted mb-3 font-mono text-[11px] tracking-wider uppercase">
                    Contents
                  </p>
                  <ol className="border-border space-y-2 border-l pl-4 text-sm">
                    {article.toc.map((heading) => (
                      <li
                        key={heading.id}
                        className={heading.depth === 3 ? "pl-3" : undefined}
                      >
                        <a
                          href={`#${heading.id}`}
                          className="text-fg-muted hover:text-accent block leading-snug transition-colors"
                        >
                          {heading.text}
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
              </aside>
            ) : (
              <div className="hidden lg:block" />
            )}

            <div className="min-w-0">
              <MdxContent source={article.body} />
            </div>
          </div>

          {related.length > 0 && (
            <section className="border-border mt-20 border-t pt-10">
              <h2 className="text-fg-muted mb-6 font-mono text-xs tracking-wider uppercase">
                Related notes
              </h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {related.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/writing/${item.slug}`}
                    className="border-border hover:border-accent rounded-md border p-4 transition-colors"
                  >
                    <p className="text-fg-muted font-mono text-[11px]">
                      {formatArticleDate(item.date)}
                    </p>
                    <p className="font-display text-fg mt-1.5 text-xl leading-snug">
                      {item.title}
                    </p>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </Container>
      </article>
    </>
  );
}
