import type { APIContext } from "astro";
import siteData from "../../content/metadata.json";
import { getContentCollection } from "../content";
import { feedItems } from "./feed";

export async function loadFeed(context: APIContext) {
  const site = import.meta.env.DEV
    ? new URL(context.url.origin)
    : (context.site ?? new URL(siteData.siteUrl));
  const items = feedItems(
    await getContentCollection("articles"),
    site,
    import.meta.env.PUBLIC_STRAPI_ASSET_BASE_URL || import.meta.env.STRAPI_URL,
  );
  return { site, items };
}
