import { describe, expect, it } from "vitest";
import {
  absoluteUrl,
  getSiteUrl,
  isPreviewDeployment,
  normalizeSiteUrl,
} from "./site-url";

describe("site-url", () => {
  it("prefers NEXT_PUBLIC_SITE_URL over VERCEL_PROJECT_PRODUCTION_URL", () => {
    const url = getSiteUrl({
      NODE_ENV: "production",
      NEXT_PUBLIC_SITE_URL: "https://sawgatchhetri.com/",
      VERCEL_PROJECT_PRODUCTION_URL: "portfolio.vercel.app",
    });
    expect(url).toBe("https://sawgatchhetri.com");
  });

  it("falls back to https://VERCEL_PROJECT_PRODUCTION_URL when NEXT_PUBLIC_SITE_URL is unset", () => {
    const url = getSiteUrl({
      NODE_ENV: "production",
      VERCEL_PROJECT_PRODUCTION_URL: "my-portfolio.vercel.app",
    });
    expect(url).toBe("https://my-portfolio.vercel.app");
  });

  it("falls back to http://localhost:3000 when both env vars are absent or blank", () => {
    expect(getSiteUrl({ NODE_ENV: "development" })).toBe("http://localhost:3000");
    expect(
      getSiteUrl({
        NODE_ENV: "development",
        NEXT_PUBLIC_SITE_URL: "   ",
        VERCEL_PROJECT_PRODUCTION_URL: "",
      })
    ).toBe("http://localhost:3000");
  });

  it("normalizes protocol and strips trailing slashes", () => {
    expect(normalizeSiteUrl("example.com/")).toBe("https://example.com");
    expect(normalizeSiteUrl("https://example.com/sub///")).toBe(
      "https://example.com/sub"
    );
  });

  it("builds absolute URLs correctly", () => {
    const env = {
      NODE_ENV: "production" as const,
      NEXT_PUBLIC_SITE_URL: "https://sawgatchhetri.com",
    };
    expect(absoluteUrl("/", env)).toBe("https://sawgatchhetri.com");
    expect(absoluteUrl("/work/last-write", env)).toBe(
      "https://sawgatchhetri.com/work/last-write"
    );
    expect(absoluteUrl("about", env)).toBe("https://sawgatchhetri.com/about");
  });

  it("detects preview deployments accurately", () => {
    expect(isPreviewDeployment({ NODE_ENV: "production", VERCEL_ENV: "preview" })).toBe(
      true
    );
    expect(
      isPreviewDeployment({ NODE_ENV: "development", VERCEL_ENV: "development" })
    ).toBe(true);
    expect(
      isPreviewDeployment({ NODE_ENV: "production", VERCEL_ENV: "production" })
    ).toBe(false);
    expect(isPreviewDeployment({ NODE_ENV: "production" })).toBe(false);
  });
});
