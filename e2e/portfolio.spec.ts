import fs from "node:fs";
import path from "node:path";
import { expect, test } from "@playwright/test";

test.describe("navigation", () => {
  test("navigates across primary header routes and footer Now link", async ({
    page,
  }) => {
    await page.goto("/");
    await expect(
      page.getByRole("heading", {
        level: 1,
        name: "Building systems that hold up when things go wrong.",
      })
    ).toBeVisible();

    const header = page.getByRole("banner");
    await header.getByRole("link", { name: "Work" }).click();
    await expect(page).toHaveURL(/\/work$/);
    await expect(
      page.getByRole("heading", { level: 1, name: "Case studies" })
    ).toBeVisible();

    await header.getByRole("link", { name: "Writing" }).click();
    await expect(page).toHaveURL(/\/writing$/);
    await expect(
      page.getByRole("heading", { level: 1, name: "Engineering Notes" })
    ).toBeVisible();

    await header.getByRole("link", { name: "About" }).click();
    await expect(page).toHaveURL(/\/about$/);
    await expect(
      page.getByRole("heading", { level: 1, name: "Sawgat Chhetri" })
    ).toBeVisible();

    await header.getByRole("link", { name: "Contact" }).click();
    await expect(page).toHaveURL(/\/contact$/);
    await expect(
      page.getByRole("heading", { level: 1, name: "Get in touch" })
    ).toBeVisible();

    await page.getByRole("contentinfo").getByRole("link", { name: "Now" }).click();
    await expect(page).toHaveURL(/\/now$/);
    await expect(
      page.getByRole("heading", { level: 1, name: "What I'm focused on" })
    ).toBeVisible();
  });

  test("mobile menu opens, closes on Escape, and returns focus at 360px", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 360, height: 800 });
    await page.goto("/");

    const toggle = page.locator('button[aria-controls="mobile-navigation"]');
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await toggle.click();
    await expect(toggle).toHaveAttribute("aria-expanded", "true");

    const mobileNav = page.locator("#mobile-navigation");
    await expect(mobileNav).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await expect(toggle).toBeFocused();

    await toggle.click();
    await mobileNav.getByRole("link", { name: "Work" }).click();
    await expect(page).toHaveURL(/\/work$/);
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
  });
});

test.describe("case studies", () => {
  test("navigates between Last-Write and SpecLens case studies", async ({ page }) => {
    await page.goto("/work");
    await page.getByRole("link", { name: "Last-Write", exact: true }).first().click();
    await expect(page).toHaveURL(/\/work\/last-write$/);
    await expect(
      page.getByRole("heading", { level: 1, name: "Last-Write" })
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "What I could not verify" })
    ).toBeVisible();
    await expect(
      page.getByRole("img", { name: /Last-Write system architecture/i })
    ).toBeVisible();

    await page.getByRole("link", { name: /Next project/i }).click();
    await expect(page).toHaveURL(/\/work\/speclens$/);
    await expect(
      page.getByRole("heading", { level: 1, name: "SpecLens" })
    ).toBeVisible();
    await expect(page.getByRole("cell", { name: "0.75", exact: true })).toBeVisible();
    await expect(page.getByRole("cell", { name: "0.5417", exact: true })).toBeVisible();

    await page.getByRole("link", { name: /Previous project/i }).click();
    await expect(page).toHaveURL(/\/work\/last-write$/);
  });
});

test.describe("writing empty state, draft exclusion, and feed", () => {
  test("shows designed empty state with noindex and excludes unpublished drafts", async ({
    page,
    request,
  }) => {
    await page.goto("/writing");
    await expect(page.getByText("First engineering notes are in draft.")).toBeVisible();
    const robots = await page.locator('meta[name="robots"]').getAttribute("content");
    expect(robots).toContain("noindex");

    const draftResp = await request.get("/writing/draft-pipeline-check");
    expect(draftResp.status()).toBe(404);

    const feedResp = await request.get("/feed.xml");
    expect(feedResp.status()).toBe(200);
    const feedXml = await feedResp.text();
    expect(feedXml).toContain('<rss version="2.0"');
    expect(feedXml).not.toContain("draft-pipeline-check");
  });
});

test.describe("contact links and resume safeguard", () => {
  test("renders verified contact links and resume state", async ({ page, request }) => {
    await page.goto("/contact");
    await expect(page.getByRole("link", { name: /Send email/i })).toHaveAttribute(
      "href",
      "mailto:sawgatchettri001@gmail.com"
    );
    await expect(page.getByRole("link", { name: /GitHub/i }).first()).toHaveAttribute(
      "href",
      "https://github.com/sawgatio"
    );
    await expect(page.getByRole("link", { name: /LinkedIn/i }).first()).toHaveAttribute(
      "href",
      "https://www.linkedin.com/in/sawgat-chhetri"
    );

    const hasResume = fs.existsSync(path.join(process.cwd(), "public", "resume.pdf"));
    if (hasResume) {
      await expect(
        page.getByRole("link", { name: /Download resume \(PDF\)/i })
      ).toHaveAttribute("href", "/resume.pdf");
      const pdfResp = await request.get("/resume.pdf");
      expect(pdfResp.status()).toBe(200);
      expect(pdfResp.headers()["content-type"]).toContain("application/pdf");
    } else {
      await expect(
        page.getByRole("button", { name: /Resume coming soon/i })
      ).toHaveAttribute("aria-disabled", "true");
    }

    await expect(
      page.getByRole("button", { name: /Copy sawgatchettri001@gmail.com/i })
    ).toBeVisible();
  });
});
