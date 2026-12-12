import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import siteData from "../content/metadata.json";
import { loadFeed } from "../lib/rss/load";

export async function GET(context: APIContext) {
  const { site, items } = await loadFeed(context);
  const latest = Math.max(...items.map((item) => item.modified.getTime()));
  const title = siteData.feedTitle;
  const escape = Bun.escapeHTML;
  const response = await rss({
    title,
    description: siteData.description,
    site,
    xmlns: {
      atom: "http://www.w3.org/2005/Atom",
      dc: "http://purl.org/dc/elements/1.1/",
    },
    items: items.map((item) => ({
      title: item.title,
      pubDate: item.published,
      description: item.summary,
      link: item.url,
      content: item.html || undefined,
      customData: `<dc:creator>${escape(siteData.author)}</dc:creator>`,
    })),
    customData: [
      `<atom:link href="${new URL("/feed.xml", site)}" rel="self" type="application/rss+xml" />`,
      `<language>${siteData.language}</language>`,
      Number.isFinite(latest)
        ? `<lastBuildDate>${new Date(latest).toUTCString()}</lastBuildDate>`
        : "",
      `<generator>${escape(siteData.generator)}</generator>`,
      `<image><url>${new URL("/icons/icon-144x144.png", site)}</url><title>${escape(title)}</title><link>${site}</link><width>144</width><height>144</height></image>`,
    ].join(""),
  });
  return new Response(response.body, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
