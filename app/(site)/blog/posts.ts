// Server-only blog loader: reads Markdown files from content/blog/, parses the
// front matter with gray-matter, and renders the body to HTML with marked.
// Each `<slug>.md` becomes the post at /blog/<slug>.
import "server-only";
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";

const BLOG_DIR = path.join(process.cwd(), "content", "blog");

export type BlogMeta = {
  slug: string;
  title: string;
  place: string;
  date: string; // raw, for sorting (e.g. "2026-01-15" or "2025")
  dateLabel: string; // formatted for display (e.g. "January 2026")
  excerpt: string;
  image: string; // optional hero image path under /public (e.g. /blog/kyoto.jpg)
  imageAlt: string;
};

export type BlogPost = BlogMeta & { html: string };

function rawDate(value: unknown): string {
  // YAML turns an unquoted ISO date into a Date; normalize everything to text.
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  return value == null ? "" : String(value);
}

function formatDate(raw: string): string {
  if (/^\d{4}-\d{2}-\d{2}/.test(raw)) {
    const d = new Date(raw);
    if (!Number.isNaN(d.getTime())) {
      return d.toLocaleDateString("en-US", {
        month: "long",
        year: "numeric",
        timeZone: "UTC",
      });
    }
  }
  return raw;
}

function firstParagraph(markdown: string): string {
  const block = markdown.trim().split(/\n\s*\n/)[0] || "";
  return block.replace(/[#>*_`[\]]/g, "").replace(/\s+/g, " ").trim();
}

function toMeta(slug: string, data: Record<string, unknown>, body: string): BlogMeta {
  const raw = rawDate(data.date);
  return {
    slug,
    title: typeof data.title === "string" ? data.title : slug,
    place: typeof data.place === "string" ? data.place : "",
    date: raw,
    dateLabel: formatDate(raw),
    excerpt:
      typeof data.excerpt === "string" && data.excerpt.trim()
        ? data.excerpt.trim()
        : firstParagraph(body),
    image: typeof data.image === "string" ? data.image.trim() : "",
    imageAlt:
      typeof data.imageAlt === "string" ? data.imageAlt.trim() : "",
  };
}

function read(slug: string) {
  const full = path.join(BLOG_DIR, `${slug}.md`);
  const file = fs.readFileSync(full, "utf8");
  return matter(file);
}

export function getAllSlugs(): string[] {
  if (!fs.existsSync(BLOG_DIR)) return [];
  return fs
    .readdirSync(BLOG_DIR)
    .filter(
      (f) =>
        f.endsWith(".md") &&
        !f.startsWith("_") && // drafts: _name.md are ignored
        f.toLowerCase() !== "readme.md"
    )
    .map((f) => f.replace(/\.md$/, ""));
}

export function getAllPosts(): BlogMeta[] {
  return getAllSlugs()
    .map((slug) => {
      const { data, content } = read(slug);
      return toMeta(slug, data, content);
    })
    .sort((a, b) => b.date.localeCompare(a.date)); // newest first
}

export function getPost(slug: string): BlogPost | null {
  try {
    const { data, content } = read(slug);
    const html = marked.parse(content, { async: false }) as string;
    return { ...toMeta(slug, data, content), html };
  } catch {
    return null;
  }
}
