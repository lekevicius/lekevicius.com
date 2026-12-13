type StrapiPage<T> = {
  data: T[];
  meta: { pagination: { page: number; pageCount: number; total: number } };
};

// Older CMS deployments may cap each response. Walk every page and check
// the final unique count against the total before rendering anything.
export async function collectPages<T extends { documentId: string }>(
  fetchPage: (page: number) => Promise<StrapiPage<T>>,
) {
  const entries = new Map<string, T>();
  for (let page = 1; ; page++) {
    const { data, meta } = await fetchPage(page);
    const pagination = meta?.pagination;
    if (pagination?.page !== page || !Number.isInteger(pagination.pageCount)) {
      throw new Error("Missing or inconsistent Strapi pagination");
    }
    for (const entry of data) {
      if (!entry.documentId || entries.has(entry.documentId)) {
        throw new Error("Missing or duplicate Strapi document ID");
      }
      entries.set(entry.documentId, entry);
    }
    if (page >= pagination.pageCount) {
      if (entries.size !== pagination.total) {
        throw new Error("Incomplete Strapi collection");
      }
      return [...entries.values()];
    }
    if (!data.length) throw new Error("Empty intermediate Strapi page");
  }
}
