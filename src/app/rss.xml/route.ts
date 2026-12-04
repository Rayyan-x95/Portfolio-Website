import { posts, parsePostDate } from "@/lib/blog-data";

const SITE = "https://rayyan.ninety5.in";

export const dynamic = "force-static";

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function GET() {
  const sorted = [...posts].sort((a, b) => parsePostDate(b.date).localeCompare(parsePostDate(a.date)));
  const latest = sorted.length ? parsePostDate(sorted[0].date) : new Date().toISOString();

  const items = sorted
    .map(
      (p) => `    <item>
      <title>${esc(p.title)}</title>
      <link>${SITE}/blog/${p.slug}</link>
      <guid isPermaLink="true">${SITE}/blog/${p.slug}</guid>
      <pubDate>${new Date(parsePostDate(p.date)).toUTCString()}</pubDate>
      <description>${esc(p.excerpt)}</description>
    </item>`
    )
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Mohammed Rayyan M — Blog</title>
    <link>${SITE}/blogs</link>
    <description>Technical insights on AOSP, kernel engineering, interface design and AI.</description>
    <language>en</language>
    <lastBuildDate>${new Date(latest).toUTCString()}</lastBuildDate>
    <atom:link href="${SITE}/rss.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: { "content-type": "application/rss+xml; charset=utf-8" },
  });
}
