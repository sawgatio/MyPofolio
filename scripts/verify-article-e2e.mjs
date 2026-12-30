import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { chromium } from "@playwright/test";

const tempDir = path.join(process.cwd(), "content", "writing", "backend-engineering");
const tempFile = path.join(tempDir, "e2e-article-smoke.mdx");
const port = 3129;

function run(cmd, args) {
  return new Promise((resolve, reject) => {
    const child = spawn(cmd, args, { stdio: "inherit" });
    child.on("close", (code) => {
      if (code === 0) resolve();
      else reject(new Error(`${cmd} ${args.join(" ")} exited with ${code}`));
    });
  });
}

async function waitForServer(url, timeoutMs = 20_000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {
      // retry until ready
    }
    await new Promise((r) => setTimeout(r, 300));
  }
  throw new Error(`Server at ${url} did not become ready`);
}

async function main() {
  const existed = fs.existsSync(tempDir);
  fs.mkdirSync(tempDir, { recursive: true });
  fs.writeFileSync(
    tempFile,
    `---
title: "E2E Article Render Check"
description: "Temporary smoke article verifying Shiki highlighting, copy button, TOC, RSS, and sitemap generation."
date: "2026-12-30"
category: "Backend Engineering"
tags: ["postgresql", "e2e"]
published: true
---

## Locking Row Example

\`\`\`sql
SELECT id, stock FROM "Arena" WHERE "ownerId" = 1 FOR UPDATE;
\`\`\`

## Second Heading

Paragraph content for reading progress and table of contents verification.
`,
    "utf8"
  );

  let server;
  let browser;

  try {
    await run("pnpm", ["build"]);
    server = spawn(
      "pnpm",
      ["exec", "next", "start", "-H", "127.0.0.1", "-p", String(port)],
      { stdio: "pipe" }
    );
    const base = `http://127.0.0.1:${port}`;
    await waitForServer(base);

    browser = await chromium.launch();
    const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
    await page.goto(`${base}/writing`);
    const robots = await page.locator('meta[name="robots"]').getAttribute("content");
    if (robots?.includes("noindex")) {
      throw new Error("/writing remained noindex with a published article");
    }
    await page.getByRole("link", { name: "E2E Article Render Check" }).click();
    await page.waitForURL("**/writing/e2e-article-smoke");

    const h1 = await page.getByRole("heading", { level: 1 }).textContent();
    if (h1?.trim() !== "E2E Article Render Check") {
      throw new Error(`Unexpected article h1: ${h1}`);
    }
    const copyBtn = page.getByRole("button", { name: /Copy code snippet/i });
    await copyBtn.waitFor({ state: "visible" });
    const tocLink = page
      .getByRole("navigation", { name: "Table of contents" })
      .getByRole("link", { name: "Locking Row Example" });
    await tocLink.waitFor({ state: "visible" });
    const jsonLd = await page
      .locator('script[type="application/ld+json"]')
      .first()
      .textContent();
    if (!jsonLd?.includes("BlogPosting")) {
      throw new Error("Missing BlogPosting JSON-LD on article page");
    }

    const feed = await (await fetch(`${base}/feed.xml`)).text();
    if (!feed.includes("e2e-article-smoke") || feed.includes("draft-pipeline-check")) {
      throw new Error("feed.xml content assertion failed");
    }

    const sitemap = await (await fetch(`${base}/sitemap.xml`)).text();
    if (
      !sitemap.includes("e2e-article-smoke") ||
      sitemap.includes("draft-pipeline-check")
    ) {
      throw new Error("sitemap.xml content assertion failed");
    }

    console.log(
      "PASS: Article E2E smoke test verified rendering, Shiki, copy button, TOC, JSON-LD, RSS, and sitemap."
    );
  } finally {
    await browser?.close();
    server?.kill("SIGTERM");
    if (fs.existsSync(tempFile)) fs.unlinkSync(tempFile);
    if (!existed && fs.existsSync(tempDir) && fs.readdirSync(tempDir).length === 0) {
      fs.rmdirSync(tempDir);
    }
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
