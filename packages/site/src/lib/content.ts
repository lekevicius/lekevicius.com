import { getCollection } from "astro:content";
import type { CollectionEntryMap } from "./strapiTypes";

export type ContentCollectionName = keyof CollectionEntryMap;

export const isDevContentEnabled =
  import.meta.env.DEV && import.meta.env.DEV_DRAFTS !== "false";

function key({ data }: CollectionEntryMap[ContentCollectionName]) {
  if ("slug" in data) return data.slug;
  if ("link" in data) return data.link;
}

export async function getContentCollection<C extends ContentCollectionName>(
  collection: C,
): Promise<CollectionEntryMap[C][]> {
  const strapiEntries = import.meta.env.STRAPI_URL
    ? ((await getCollection(
        collection as never,
      )) as unknown as CollectionEntryMap[C][])
    : [];
  if (!isDevContentEnabled) return strapiEntries;

  const { devContent } = await import("../content/devContent");
  const drafts = devContent[collection] as CollectionEntryMap[C][];
  const replaced = new Set(drafts.map(key).filter(Boolean));
  return [
    ...drafts,
    ...strapiEntries.filter((entry) => !replaced.has(key(entry))),
  ];
}
