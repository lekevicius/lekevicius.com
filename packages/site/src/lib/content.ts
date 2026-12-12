import { getCollection } from "astro:content";
import type { CollectionEntryMap } from "./strapiTypes";

export async function getContentCollection<C extends keyof CollectionEntryMap>(
  collection: C,
): Promise<CollectionEntryMap[C][]> {
  if (!import.meta.env.STRAPI_URL) return [];
  return (await getCollection(
    collection as never,
  )) as unknown as CollectionEntryMap[C][];
}
