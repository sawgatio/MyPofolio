export function normalizeSiteUrl(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) {
    return "http://localhost:3000";
  }

  const withProtocol =
    trimmed.startsWith("http://") || trimmed.startsWith("https://")
      ? trimmed
      : `https://${trimmed}`;

  const parsed = new URL(withProtocol);
  const pathname = parsed.pathname.replace(/\/+$/, "");
  return `${parsed.origin}${pathname}`;
}

export function getSiteUrl(env: NodeJS.ProcessEnv = process.env): string {
  if (env.NEXT_PUBLIC_SITE_URL?.trim()) {
    return normalizeSiteUrl(env.NEXT_PUBLIC_SITE_URL);
  }

  if (env.VERCEL_PROJECT_PRODUCTION_URL?.trim()) {
    return normalizeSiteUrl(`https://${env.VERCEL_PROJECT_PRODUCTION_URL}`);
  }

  return "http://localhost:3000";
}

export function absoluteUrl(path = "/", env: NodeJS.ProcessEnv = process.env): string {
  const base = getSiteUrl(env);
  if (!path || path === "/") {
    return base;
  }
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${base}${normalizedPath}`;
}

export function isPreviewDeployment(env: NodeJS.ProcessEnv = process.env): boolean {
  const vercelEnv = env.VERCEL_ENV?.trim();
  return Boolean(vercelEnv && vercelEnv !== "production");
}
