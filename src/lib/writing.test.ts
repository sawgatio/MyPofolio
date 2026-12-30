import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import {
  getPublishedArticleBySlug,
  getPublishedArticles,
  loadAllArticles,
  parseArticleSource,
} from "./writing";
import {
  calculateReadingTime,
  extractToc,
  filterArticles,
  formatArticleDate,
  getRelatedArticles,
  slugifyHeading,
  type ArticleMeta,
} from "./writing-utils";

const tempDirs: string[] = [];

function makeTempWritingDir(): string {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "portfolio-mdx-"));
  tempDirs.push(dir);
  return dir;
}

afterEach(() => {
  for (const dir of tempDirs.splice(0)) {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

describe("writing MDX pipeline", () => {
  it("parses valid frontmatter and calculates readingTime when omitted", () => {
    const words = "reliability ".repeat(420);
    const source = `---
title: "Row Locks in Practice"
description: "Understanding pessimistic locking and transaction boundaries in PostgreSQL."
date: "2026-12-01"
category: "Backend Engineering"
tags: ["postgresql", "concurrency"]
published: true
---

## Overview

${words}
`;
    const article = parseArticleSource(source, "row-locks", "test.mdx");
    expect(article.slug).toBe("row-locks");
    expect(article.category).toBe("Backend Engineering");
    expect(article.readingTime).toBeGreaterThanOrEqual(2);
    expect(article.toc).toEqual([{ depth: 2, text: "Overview", id: "overview" }]);
  });

  it("respects explicit readingTime when supplied", () => {
    const source = `---
title: "Explicit Reading Time"
description: "Confirms frontmatter readingTime overrides computed value."
date: "2026-12-02"
category: "System Design"
tags: ["notes"]
published: false
readingTime: 9
---

Short body.
`;
    const article = parseArticleSource(source, "explicit", "explicit.mdx");
    expect(article.readingTime).toBe(9);
  });

  it("throws descriptive errors on invalid category or date", () => {
    const badCategory = `---
title: "Invalid Category"
description: "Should fail zod enum validation cleanly."
date: "2026-12-01"
category: "Marketing"
tags: []
published: true
---

Body.
`;
    expect(() => parseArticleSource(badCategory, "bad", "bad.mdx")).toThrow(
      /Invalid frontmatter in bad\.mdx/
    );

    const badDate = `---
title: "Invalid Date"
description: "Should fail date validation cleanly."
date: "not-a-date"
category: "Applied AI"
tags: []
published: true
---

Body.
`;
    expect(() => parseArticleSource(badDate, "bad-date", "bad-date.mdx")).toThrow(
      /Invalid frontmatter in bad-date\.mdx/
    );
  });

  it("excludes unpublished fixtures in the real content/writing directory", () => {
    const allWithDrafts = loadAllArticles({ includeDrafts: true });
    expect(allWithDrafts.some((a) => a.slug === "draft-pipeline-check")).toBe(true);

    const published = getPublishedArticles();
    expect(published.some((a) => a.slug === "draft-pipeline-check")).toBe(false);
    expect(getPublishedArticleBySlug("draft-pipeline-check")).toBeUndefined();
  });

  it("loads published articles from nested category folders without code changes", () => {
    const dir = makeTempWritingDir();
    const catDir = path.join(dir, "applied-ai");
    fs.mkdirSync(catDir, { recursive: true });
    fs.writeFileSync(
      path.join(catDir, "hybrid-search.mdx"),
      `---
title: "Hybrid Search with RRF"
description: "Fusing pgvector and full-text search in one PostgreSQL query."
date: "2026-12-10"
category: "Applied AI"
tags: ["pgvector", "rag"]
published: true
---

## Why RRF works

Content here.
`,
      "utf8"
    );
    fs.writeFileSync(
      path.join(catDir, "hidden-draft.mdx"),
      `---
title: "Hidden Draft"
description: "Draft article that must never be returned as published."
date: "2026-12-11"
category: "Applied AI"
tags: ["rag"]
published: false
---

Draft body.
`,
      "utf8"
    );

    const published = getPublishedArticles(dir);
    expect(published.map((a) => a.slug)).toEqual(["hybrid-search"]);
    expect(getPublishedArticleBySlug("hidden-draft", dir)).toBeUndefined();
  });

  it("rejects duplicate slugs across categories", () => {
    const dir = makeTempWritingDir();
    const d1 = path.join(dir, "backend");
    const d2 = path.join(dir, "ai");
    fs.mkdirSync(d1, { recursive: true });
    fs.mkdirSync(d2, { recursive: true });
    const doc = `---
title: "Duplicate Slug Test"
description: "Used to verify duplicate slug detection."
date: "2026-12-10"
category: "Engineering Notes"
tags: []
published: true
---

Body.
`;
    fs.writeFileSync(path.join(d1, "same.mdx"), doc, "utf8");
    fs.writeFileSync(path.join(d2, "same.mdx"), doc, "utf8");

    expect(() => loadAllArticles({ rootDir: dir, includeDrafts: true })).toThrow(
      /Duplicate article slug/
    );
  });

  it("ignores headings inside fenced code blocks during TOC extraction", () => {
    const md = `## Real Section
\`\`\`bash
## Not a heading
### Also not a heading
\`\`\`
### Sub Section
### Sub Section`;
    expect(extractToc(md)).toEqual([
      { depth: 2, text: "Real Section", id: "real-section" },
      { depth: 3, text: "Sub Section", id: "sub-section" },
      { depth: 3, text: "Sub Section", id: "sub-section-1" },
    ]);
  });

  it("calculates reading time floor of 1 minute", () => {
    expect(calculateReadingTime("Just a short note.")).toBe(1);
    expect(calculateReadingTime("alpha ".repeat(600))).toBe(3);
  });

  it("filters and ranks related articles cleanly", () => {
    const sample: ArticleMeta[] = [
      {
        slug: "pg-locks",
        title: "PostgreSQL Row Locks",
        description: "Preventing oversells with FOR UPDATE.",
        date: "2026-12-01",
        category: "Backend Engineering",
        tags: ["postgresql", "concurrency"],
        published: true,
        readingTime: 4,
      },
      {
        slug: "redis-idempotency",
        title: "Redis Idempotency Keys",
        description: "Handling duplicate retries safely.",
        date: "2026-12-05",
        category: "Backend Engineering",
        tags: ["redis", "concurrency"],
        published: true,
        readingTime: 5,
      },
      {
        slug: "rrf-eval",
        title: "Measuring Hybrid Retrieval",
        description: "Evaluating pgvector and tsvector recall.",
        date: "2026-12-09",
        category: "Applied AI",
        tags: ["pgvector", "evaluation"],
        published: true,
        readingTime: 6,
      },
    ];

    expect(
      filterArticles(sample, { category: "Applied AI" }).map((a) => a.slug)
    ).toEqual(["rrf-eval"]);
    expect(filterArticles(sample, { query: "retries" }).map((a) => a.slug)).toEqual([
      "redis-idempotency",
    ]);
    expect(getRelatedArticles(sample[0]!, sample).map((a) => a.slug)).toEqual([
      "redis-idempotency",
    ]);
  });

  it("handles YAML Date objects, heading slugification, and date formatting", () => {
    const yamlDateSource = `---
title: "YAML Date Test"
description: "Verifies gray-matter Date instances coerce cleanly to YYYY-MM-DD."
date: 2026-12-15
category: "Build Logs"
tags: ["yaml"]
published: true
---

## Hello World! (v2)
`;
    const parsed = parseArticleSource(yamlDateSource, "yaml-date", "yaml.mdx");
    expect(parsed.date).toBe("2026-12-15");
    expect(formatArticleDate(parsed.date)).toBe("Dec 15, 2026");
    expect(slugifyHeading("Hello World! (v2)")).toBe("hello-world-v2");
  });

  it("rejects missing required fields and non-positive readingTime", () => {
    const missingDesc = `---
title: "No Desc"
date: "2026-12-15"
category: "Open Source"
published: false
---

Body.
`;
    expect(() => parseArticleSource(missingDesc, "no-desc", "no-desc.mdx")).toThrow(
      /description/
    );

    const zeroReading = `---
title: "Zero Reading"
description: "Valid description long enough to pass validation."
date: "2026-12-15"
category: "Open Source"
published: false
readingTime: 0
---

Body.
`;
    expect(() => parseArticleSource(zeroReading, "zero", "zero.mdx")).toThrow(
      /readingTime/
    );
  });
});
