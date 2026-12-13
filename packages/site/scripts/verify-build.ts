import { SyntaxValidator } from "fast-xml-validator";
import assert from "node:assert/strict";
import { XMLParser } from "fast-xml-parser";
import { fromHtml } from "hast-util-from-html";
import { visit } from "unist-util-visit";
import { existsSync, readFileSync } from "node:fs";

const read = (file: string) => readFileSync("dist/" + file, "utf8");
const xml = read("feed.xml");
assert.equal(SyntaxValidator.validate(xml), true);
assert.equal(xml, read("feed-articles.xml"));
assert.equal(read("feed.json"), read("feed/json/index.json"));
const json = JSON.parse(read("feed.json"));
const { channel } = new XMLParser({
  ignoreAttributes: false,
  parseTagValue: false,
  isArray: (_, path) => path === "rss.channel.item",
}).parse(xml).rss;
const items = channel.item ?? [];
assert.equal(json.version, "https://jsonfeed.org/version/1.1");
assert.equal(
  channel["atom:link"]["@_href"],
  new URL("/feed.xml", json.home_page_url).href,
);
assert.equal(channel.title, json.title);
assert.equal(json.feed_url, new URL("/feed.json", json.home_page_url).href);
for (const url of [json.icon, json.favicon, json.authors[0].avatar]) {
  assert(existsSync("dist" + new URL(url).pathname), url);
}
assert.equal(items.length, json.items.length);
const ids = new Set<string>();
let previous = Infinity;
for (const [i, item] of json.items.entries()) {
  assert(!ids.has(item.id));
  ids.add(item.id);
  assert.equal(items[i].guid["#text"], item.id);
  assert.equal(items[i].link, item.url);
  assert.equal(items[i]["content:encoded"], item.content_html);
  assert(item.content_html || item.content_text);
  const published = Date.parse(item.date_published);
  assert(published <= previous && Date.parse(item.date_modified) >= published);
  previous = published;
  assert(existsSync(`dist${new URL(item.url).pathname}/index.html`), item.url);
  visit(
    fromHtml(item.content_html ?? "", { fragment: true }),
    "element",
    ({ properties }) => {
      for (const url of [properties.href, properties.src]) {
        if (typeof url === "string")
          assert.match(url, /^(https?:\/\/|mailto:)/);
      }
    },
  );
}

assert(!existsSync("dist/journal"));
assert(!existsSync("dist/og/journal"));
const writing = read("writing/index.html");
assert(!/href="\/(?:journal|feed[./])/.test(writing.split("<body").pop()!));
assert(writing.includes('href="/2015/sliding-screens-pattern"'));
const slidingScreens = read("2015/sliding-screens-pattern/index.html");
for (const map of ["Snapchat Map", "Tinder Map"])
  assert(slidingScreens.includes(map));
assert(!existsSync("dist/drafts/index.html"));
assert(!existsSync("dist/og/drafts.png"));
assert(!existsSync("dist/gallery"));
assert(!read("sitemap-0.xml").includes("/gallery/"));
assert(!read("sitemap-0.xml").includes("/drafts/"));
let count = 0;
for (const page of new Bun.Glob("**/*.html").scanSync("dist")) {
  const html = read(page);
  count++;
  assert(
    !/src\/assets\/dev-content|data-local-draft|href="\/drafts\/?"/.test(html),
    page,
  );
  const feeds = new Set<string>();
  visit(fromHtml(html), "element", ({ tagName, properties }) => {
    if (tagName === "meta" && properties.property === "og:image") {
      const url = new URL(String(properties.content));
      if (url.origin === new URL(json.home_page_url).origin) {
        assert(
          existsSync("dist" + url.pathname),
          `${page} missing ${url.pathname}`,
        );
      }
    }
    if (
      tagName === "link" &&
      Array.isArray(properties.rel) &&
      properties.rel.includes("alternate")
    ) {
      feeds.add(String(properties.href));
    }
    const path =
      tagName === "a"
        ? properties.href
        : tagName === "img"
          ? properties.src
          : undefined;
    if (
      typeof path !== "string" ||
      !path.startsWith("/") ||
      path.startsWith("//")
    )
      return;
    const dest =
      "dist" + decodeURIComponent(new URL(path, json.home_page_url).pathname);
    assert(
      existsSync(dest) || existsSync(dest + "/index.html"),
      `${page} links to missing ${path}`,
    );
  });
  assert(
    feeds.has(json.feed_url) && feeds.has(channel["atom:link"]["@_href"]),
    page,
  );
}
console.log(
  `Checked ${count} HTML files and ${items.length} matching items in both feed formats and aliases.`,
);
