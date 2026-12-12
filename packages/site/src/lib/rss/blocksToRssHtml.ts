import { absoluteUrl, markdownToHtml, type FeedContext } from "../markdown";
import {
  getStrapiMediaUrl,
  type StrapiContentComponents,
  type StrapiMedia,
} from "../strapiTypes";

export function mediaUrl(
  media: StrapiMedia | null | undefined,
  context: FeedContext,
) {
  const value = getStrapiMediaUrl(media?.url, context.strapiPublicUrl);
  return value ? absoluteUrl(value, context.article) : undefined;
}

function renderMedia(
  media: StrapiMedia | null | undefined,
  context: FeedContext,
  caption?: string | null,
  link?: string | null,
) {
  const url = mediaUrl(media, context);
  if (!media || !url) return "";
  const escape = Bun.escapeHTML;
  const src = escape(url);
  if (!media.mime.startsWith("image/")) {
    return `<p><a href="${src}">${escape(caption || media.name)}</a></p>`;
  }
  const alt = escape(media.alternativeText || caption || "");
  const width = media.width ? ` width="${Number(media.width)}"` : "";
  const height = media.height ? ` height="${Number(media.height)}"` : "";
  const image = `<img src="${src}" alt="${alt}"${width}${height}>`;
  const href = link && absoluteUrl(link, context.article);
  const content = href ? `<a href="${escape(href)}">${image}</a>` : image;
  const label = caption ? `<figcaption>${escape(caption)}</figcaption>` : "";
  return `<figure>${content}${label}</figure>`;
}

export function blocksToRssHtml(
  blocks: StrapiContentComponents | null | undefined,
  context: FeedContext,
) {
  return (blocks ?? [])
    .flatMap((block) => {
      switch (block.__component) {
        case "shared.rich-text":
          return markdownToHtml(block.body ?? "", context);
        case "shared.media":
          return renderMedia(
            block.file,
            context,
            block.caption || block.file?.caption,
            block.link,
          );
        case "shared.slide":
          return [
            renderMedia(block.image, context, block.image?.caption),
            markdownToHtml(block.text ?? "", context),
          ];
      }
    })
    .filter(Boolean)
    .join("\n");
}
