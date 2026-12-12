import { fromHtml } from "hast-util-from-html";
import { toText } from "hast-util-to-text";
import type { ArticleEntry } from "../strapiTypes";
import { blocksToRssHtml, mediaUrl } from "./blocksToRssHtml";

export const FEED_ITEM_LIMIT = 30;

export function feedItems(
  entries: ArticleEntry[],
  site: URL,
  strapiPublicUrl?: string,
) {
  return entries
    .filter(
      ({ data }) =>
        data.slug?.trim() && Number.isFinite(Date.parse(data.createdAt)),
    )
    .sort(
      (a, b) =>
        Date.parse(b.data.createdAt) - Date.parse(a.data.createdAt) ||
        a.id.localeCompare(b.id),
    )
    .slice(0, FEED_ITEM_LIMIT)
    .map(({ data }) => {
      const published = new Date(data.createdAt);
      const updated = new Date(data.updatedAt);
      const modified = updated > published ? updated : published;
      // Preserve existing item IDs. Resolve links against the article page,
      // including query strings and fragments, never against the feed URL.
      const article = new URL(
        `/${published.getUTCFullYear()}/${data.slug}`,
        site,
      );
      const context = { article, strapiPublicUrl };
      const html = blocksToRssHtml(data.content, context);
      const title = data.title?.trim() || "Untitled";
      const summary = data.description?.trim() || undefined;
      const text =
        toText(fromHtml(html, { fragment: true })).trim() || summary || title;
      return {
        title,
        summary,
        url: article.href,
        published,
        modified,
        html,
        text,
        image: data.cover?.mime.startsWith("image/")
          ? mediaUrl(data.cover, context)
          : undefined,
      };
    });
}
