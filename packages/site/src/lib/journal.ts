import type { MarkdownInstance } from "astro";

const sources = import.meta.glob<
  MarkdownInstance<{ title: string; link?: string }>
>("../content/journal/*.md", { eager: true });

export const journal = Object.entries(sources)
  .map(([file, post]) => {
    const name = file.split("/").pop()!.slice(0, -3);
    const date = name.slice(0, 10);
    const path = date.replaceAll("-", "/") + "/" + name.slice(11);
    return { ...post.frontmatter, date, path, Content: post.Content };
  })
  .sort((a, b) => b.date.localeCompare(a.date));
