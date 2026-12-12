import { fromHtml } from "hast-util-from-html";
import { defaultSchema, sanitize } from "hast-util-sanitize";
import { toHtml } from "hast-util-to-html";
import { visit } from "unist-util-visit";

export type FeedContext = {
  article: URL;
  strapiPublicUrl?: string;
};

export function absoluteUrl(value: string, base: URL, mail = false) {
  if (!value.trim()) return;
  try {
    const url = new URL(value, base);
    if (
      url.protocol === "https:" ||
      url.protocol === "http:" ||
      (mail && url.protocol === "mailto:")
    )
      return url.href;
  } catch {
    // Drop malformed links but retain their text.
  }
}

export function markdownToHtml(markdown: string, feed?: FeedContext) {
  // Bun preserves raw HTML (including the Loop credits). Sanitize its parsed
  // output before it reaches either Astro's set:html or a feed reader.
  const tree = sanitize(
    fromHtml(Bun.markdown.html(markdown), { fragment: true }),
    {
      ...defaultSchema,
      strip: ["script", "style", "iframe"],
      protocols: {
        ...defaultSchema.protocols,
        href: ["http", "https", "mailto"],
      },
    },
  );
  if (feed) {
    visit(tree, "element", (node) => {
      if (node.tagName === "h1") node.tagName = "h2";
      delete node.properties.className;
      for (const prop of ["href", "src"] as const) {
        const value = node.properties[prop];
        if (typeof value !== "string") continue;
        const base =
          value.startsWith("/uploads/") && feed.strapiPublicUrl
            ? new URL(feed.strapiPublicUrl)
            : feed.article;
        const url = absoluteUrl(value, base, prop === "href");
        if (url) node.properties[prop] = url;
        else delete node.properties[prop];
      }
    });
  }
  return toHtml(tree).trim();
}
