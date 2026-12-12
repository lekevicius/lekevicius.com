import type { APIContext } from "astro";
import siteData from "../content/metadata.json";
import { loadFeed } from "../lib/rss/load";

export async function GET(context: APIContext) {
  const { site, items } = await loadFeed(context);
  const author = {
    name: siteData.author,
    url: siteData.authorUrl,
    avatar: new URL("/avatar.png", site).href,
  };
  const feedUrl = new URL("/feed.json", site).href;
  const feed = {
    version: "https://jsonfeed.org/version/1.1",
    title: siteData.feedTitle,
    description: siteData.description,
    home_page_url: site.href,
    feed_url: feedUrl,
    language: siteData.language,
    user_comment: "Add this URL to your feed reader to subscribe.",
    icon: new URL("/icons/icon-512x512.png", site).href,
    favicon: new URL("/favicon.svg", site).href,
    authors: [author],
    items: items.map((item) => ({
      id: item.url,
      url: item.url,
      title: item.title,
      summary: item.summary,
      content_html: item.html || undefined,
      content_text: item.text,
      image: item.image,
      date_published: item.published.toISOString(),
      date_modified: item.modified.toISOString(),
      authors: [author],
      author, // JSON Feed 1.0 readers
    })),
  };
  return new Response(JSON.stringify(feed), {
    headers: { "Content-Type": "application/feed+json; charset=utf-8" },
  });
}
