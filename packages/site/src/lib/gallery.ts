import type { StrapiContentComponents, StrapiMedia } from "./strapiTypes";

export type GalleryItem = {
  title: string;
  href?: string;
  image?: StrapiMedia | null;
  byline: string;
  note: string;
  software: boolean;
};

export type GallerySection = { title: string; items: GalleryItem[] };

// In Strapi, a rich text heading starts a section. Each Slide has an image,
// a linked name, an optional byline, then a blank line and the author's note.
export function gallerySections(content: StrapiContentComponents) {
  const sections: GallerySection[] = [];
  let section: GallerySection = { title: "", items: [] };
  for (const block of content) {
    if (block.__component === "shared.rich-text") {
      section = { title: block.body.trim().replace(/^#+\s*/, ""), items: [] };
      continue;
    }
    if (block.__component !== "shared.slide" || !block.text?.trim()) continue;
    const [header, ...paragraphs] = block.text.trim().split(/\r?\n\s*\r?\n/);
    const [name, subtitle = ""] = header
      .split(/\r?\n/)
      .map((line) => line.trim());
    const link = name.match(/^\[(.+?)\]\((https?:\/\/\S+)\)$/i);
    if (!section.items.length) sections.push(section);
    section.items.push({
      title: link?.[1] ?? name,
      href: link?.[2],
      byline: subtitle.replace(/^(Software|Hardware)\s*·\s*/i, ""),
      software: /^Software\b/i.test(subtitle),
      image: block.image,
      note: paragraphs.join("\n\n"),
    });
  }
  return sections;
}
