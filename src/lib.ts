// Pure, framework-free logic for the SEO meta tool.
// Kept separate from the UI so it can be unit-tested in isolation.

export type TwitterCard = "summary" | "summary_large_image";

export interface SeoInput {
  title: string;
  description: string;
  url: string;
  image: string;
  siteName: string;
  twitterHandle: string;
  twitterCard: TwitterCard;
}

export const RECOMMENDED = {
  title: { min: 30, max: 60 },
  description: { min: 70, max: 160 },
} as const;

export type LengthState = "empty" | "short" | "ok" | "long";

/** Classify a field's length against its recommended range. */
export function lengthState(value: string, range: { min: number; max: number }): LengthState {
  const n = value.trim().length;
  if (n === 0) return "empty";
  if (n < range.min) return "short";
  if (n > range.max) return "long";
  return "ok";
}

/** Best-effort hostname for display (e.g. "example.com"). */
export function hostname(url: string): string {
  const raw = url.trim();
  if (!raw) return "example.com";
  try {
    return new URL(raw.includes("://") ? raw : `https://${raw}`).hostname.replace(/^www\./, "");
  } catch {
    return raw.replace(/^https?:\/\//, "").split("/")[0] || "example.com";
  }
}

function escapeAttr(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

/** Build a copy-paste block of <head> meta tags from the input. */
export function generateMetaTags(input: SeoInput): string {
  const { title, description, url, image, siteName, twitterHandle, twitterCard } = input;
  const lines: string[] = [];
  const push = (line: string) => lines.push(line);

  if (title) push(`<title>${escapeAttr(title)}</title>`);
  if (description) push(`<meta name="description" content="${escapeAttr(description)}" />`);
  if (url) push(`<link rel="canonical" href="${escapeAttr(url)}" />`);

  if (title || description || url || image || siteName) {
    push("");
    push("<!-- Open Graph (Facebook, LinkedIn, etc.) -->");
    push(`<meta property="og:type" content="website" />`);
    if (title) push(`<meta property="og:title" content="${escapeAttr(title)}" />`);
    if (description) push(`<meta property="og:description" content="${escapeAttr(description)}" />`);
    if (url) push(`<meta property="og:url" content="${escapeAttr(url)}" />`);
    if (image) push(`<meta property="og:image" content="${escapeAttr(image)}" />`);
    if (siteName) push(`<meta property="og:site_name" content="${escapeAttr(siteName)}" />`);
  }

  push("");
  push("<!-- Twitter / X -->");
  push(`<meta name="twitter:card" content="${twitterCard}" />`);
  if (title) push(`<meta name="twitter:title" content="${escapeAttr(title)}" />`);
  if (description) push(`<meta name="twitter:description" content="${escapeAttr(description)}" />`);
  if (image) push(`<meta name="twitter:image" content="${escapeAttr(image)}" />`);
  if (twitterHandle) {
    const handle = twitterHandle.startsWith("@") ? twitterHandle : `@${twitterHandle}`;
    push(`<meta name="twitter:site" content="${escapeAttr(handle)}" />`);
  }

  return lines.join("\n");
}
