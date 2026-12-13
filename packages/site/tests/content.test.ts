import { rejects } from "node:assert/strict";
import { expect, test } from "bun:test";
import { collectPages } from "../src/lib/pagination";
import { markdownToHtml } from "../src/lib/markdown";
import { feedItems } from "../src/lib/rss/feed";
import { blocksToRssHtml } from "../src/lib/rss/blocksToRssHtml";
import type { ArticleEntry, StrapiMedia } from "../src/lib/strapiTypes";

const site = new URL("https://test.example/");
const context = {
  article: new URL("/2026/story", site),
  strapiPublicUrl: "https://cdn.example/",
};

test("Bun GFM preserves formatting and credits but strips active content", () => {
  const html = markdownToHtml(`~~old~~ **new**

- [x] checked

| A | B |
|---|---|
| 1 | 2 |

<dl><dt>Design</dt><dd>A &amp; B</dd></dl>

<script>bad()</script>

<img src="x" onerror="bad()"><a href="javascript:bad()">X</a>`);
  for (const tag of ["del", "strong", "table", "dl", "dd", "input"]) {
    expect(html).toContain("<" + tag);
  }
  expect(html).not.toMatch(/javascript:|onerror|bad\(\)|<script/i);
});

test("feed links use article URL, local media stay local, and CMS uploads use the CDN", () => {
  const file = {
    mime: "image/png",
    alternativeText: '<I & "you">',
    url: { src: "/src/preview.png", width: 20, height: 30, format: "png" },
  } as StrapiMedia;
  const html = blocksToRssHtml(
    [
      {
        id: 1,
        __component: "shared.rich-text",
        body: "# Title\n\n[part](#two) [next](next) ![demo](/uploads/a.png)",
      },
      {
        id: 2,
        __component: "shared.media",
        file,
        caption: "A < B",
        link: "javascript:bad()",
      },
      {
        id: 3,
        __component: "shared.slide",
        image: { ...file, url: "/uploads/b.png" },
        text: "**Slide**",
      },
    ],
    context,
  );
  for (const fragment of [
    "<h2>Title",
    "https://test.example/2026/story#two",
    "https://test.example/2026/next",
    "https://test.example/src/preview.png",
    "https://cdn.example/uploads/a.png",
    "https://cdn.example/uploads/b.png",
    "A &lt; B",
    "<strong>Slide</strong>",
  ]) {
    expect(html).toContain(fragment);
  }
  expect(html).not.toMatch(/javascript:|<I &/);
});

test("feeds include all published articles across CMS pages in newest-first order", async () => {
  const result = await collectPages(async (page) => ({
    data: Array.from({ length: 20 }, (_, i) => ({
      documentId: String((page - 1) * 20 + i),
    })),
    meta: { pagination: { page, pageCount: 2, total: 40 } },
  }));
  const items = feedItems(
    result.map(
      ({ documentId: id }) =>
        ({
          id,
          collection: "articles",
          data: {
            id: Number(id),
            documentId: id,
            title: "Title",
            slug: id,
            createdAt: new Date(
              Date.UTC(2025, 11, 1 + Number(id)),
            ).toISOString(),
            updatedAt: "invalid",
            content: [
              {
                id: 1,
                __component: "shared.rich-text",
                body: "Tom &amp; **Jerry**.",
              },
            ],
          },
        }) satisfies ArticleEntry,
    ),
    site,
  );
  expect(items).toHaveLength(40);
  expect(items[0].url).toBe("https://test.example/2026/39");
  expect(items[39].url).toBe("https://test.example/2025/0");
  expect(items[0].text).toBe("Tom & Jerry.");
  expect(items[0].modified).toEqual(items[0].published);
});

test("the project index can grow beyond both the old API limit and the batch size", async () => {
  const total = 1007;
  const projects = await collectPages(async (page) => {
    const start = (page - 1) * 100;
    return {
      data: Array.from(
        { length: Math.min(total - start, 100) },
        (_, index) => ({
          documentId: String(start + index),
        }),
      ),
      meta: { pagination: { page, pageCount: Math.ceil(total / 100), total } },
    };
  });
  expect(projects).toHaveLength(total);
  expect(projects.at(-1)?.documentId).toBe("1006");
});

test("partial or duplicate CMS pages do not silently replace the archive", async () => {
  for (const pageCount of [1, 2]) {
    await rejects(
      collectPages(async (page) => ({
        data: [{ documentId: "same" }],
        meta: { pagination: { page, pageCount, total: 2 } },
      })),
    );
  }
});
