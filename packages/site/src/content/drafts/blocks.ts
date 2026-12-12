import type { ImageMetadata } from "astro";
import type {
  StrapiContentComponents,
  StrapiMedia,
  StrapiMediaComponent,
  StrapiSlideComponent,
} from "../../lib/strapiTypes";

const assets = import.meta.glob<ImageMetadata>(
  "../../assets/dev-content/**/*.{webp,png}",
  {
    import: "default",
    eager: true,
  },
);

export const previewDate = "2026-12-12T10:00:00Z";

export function media(path: string, alternativeText: string): StrapiMedia {
  const name = path.split("/").pop()!;
  const url = assets[`../../assets/dev-content/${path}`];
  if (!url) throw new Error(`Missing draft asset: ${path}`);
  return {
    name,
    alternativeText,
    url,
    width: url.width,
    height: url.height,
    hash: name,
    ext: "." + url.format,
    mime: "image/" + url.format,
    size: 0,
    provider: "local",
    createdAt: previewDate,
    updatedAt: previewDate,
  };
}

export function picture(
  name: string,
  alt: string,
  caption: string,
  display: StrapiMediaComponent["display"] = "plain",
  link?: string,
): StrapiMediaComponent {
  return {
    id: 0,
    __component: "shared.media",
    file: media("images/" + name + ".webp", alt),
    caption,
    display,
    link,
  };
}

export function slide(image: StrapiMedia, text: string): StrapiSlideComponent {
  return { id: 0, __component: "shared.slide", image, text };
}

export function story(
  ...blocks: (string | StrapiMediaComponent | StrapiSlideComponent)[]
): StrapiContentComponents {
  return blocks.map((block, index) =>
    typeof block === "string"
      ? { id: index + 1, __component: "shared.rich-text", body: block.trim() }
      : { ...block, id: index + 1 },
  );
}
