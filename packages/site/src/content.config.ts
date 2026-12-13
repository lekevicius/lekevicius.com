import { defineCollection } from "astro:content";
import {
  fetchContent,
  generateStrapiSchema,
} from "@sensinum/astro-strapi-loader";
import { collectPages } from "./lib/pagination";
import type { CollectionEntryMap } from "./lib/strapiTypes";

const connection = {
  url: import.meta.env.STRAPI_URL,
  token: import.meta.env.STRAPI_TOKEN,
};
const content = {
  "populate[content][populate]": "*",
  "populate[cover]": "true",
};
const illustrated = { ...content, "populate[image]": "true" };
const fields = {
  pages: content,
  articles: content,
  projects: illustrated,
  talks: illustrated,
  videos: illustrated,
  moments: {},
  appearances: {},
} satisfies Record<keyof CollectionEntryMap, Record<string, string>>;

async function createCollections() {
  if (!connection.url && import.meta.env.PROD) {
    throw new Error("STRAPI_URL is required for production builds.");
  }

  // Static pages can run without the CMS.
  const schemas = connection.url
    ? await generateStrapiSchema(connection).catch((error) => {
        if (import.meta.env.PROD) throw error;
        console.warn(
          "Strapi unavailable. Only repository pages are available.",
        );
        return undefined;
      })
    : undefined;

  return Object.fromEntries(
    Object.entries(fields).map(([name, populate]) => {
      const schema = schemas?.[name];
      if (schemas && !schema)
        throw new Error(`Missing Strapi schema for ${name}`);
      const collection = defineCollection({
        schema,
        loader: {
          name: "strapi",
          async load({ store, parseData, generateDigest }) {
            store.clear();
            if (!schema) return;
            const entries = await collectPages((page) =>
              fetchContent({
                ...connection,
                contentType: name,
                queryParams: new URLSearchParams({
                  ...populate,
                  status: "published",
                  "sort[0]": "id:asc",
                  "pagination[page]": String(page),
                  // Batch size only. collectPages continues until all records arrive.
                  "pagination[pageSize]": "100",
                }).toString(),
              }),
            );
            for (const entry of entries) {
              const id = entry.documentId;
              const data = await parseData({ id, data: entry });
              store.set({ id, data, digest: generateDigest(data) });
            }
          },
        },
      });
      return [name, collection];
    }),
  );
}

export const collections = await createCollections();
