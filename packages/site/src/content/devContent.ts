import type { CollectionDataMap, StrapiBaseFields } from "../lib/strapiTypes";
import { appearances } from "./drafts/appearances";
import { articles } from "./drafts/articles";
import { media, previewDate, slide, story } from "./drafts/blocks";
import { pages } from "./drafts/pages";
import { projects } from "./drafts/projects";

const titleSlide = media(
  "images/labor.webp",
  "The Inevitable End of Labor, LOGIN 2024",
);
const talks = [
  {
    slug: "end-of-labor",
    title: "The Inevitable End of Labor",
    presentedAt: "2024-05-30",
    note: "LOGIN 2024",
    description:
      "What happens to a society built around jobs when machines can do the work?",
    image: titleSlide,
    content: story(
      slide(
        titleSlide,
        "### Work and income\n\nIn this talk I asked what happens to the middle class if more and more of the value an economy produces can be created without paying people a salary.",
      ),
      slide(
        media(
          "images/train.webp",
          "A train under the words There is no stopping this train",
        ),
        "### Where does that leave a democracy?\n\nThe question I wanted to put to the audience at LOGIN was a political one. If fewer people earn their share of economic growth through work, how do they get a say in how it’s distributed?",
      ),
    ),
  },
  {
    slug: "loop-at-penketai",
    title: "A game without an ending",
    presentedAt: "2016-03-18",
    note: "Penketai #18",
    description: "From the first week of work on Loop to the sale of the game.",
    image: media("images/devices.webp", "Infinite Loop on iPhone and iPad"),
    content:
      story(`I told the story of [Loop](/loop) at the National Gallery of Art in Vilnius. The first few slides go through the first week one day at a time. Towards the end are a few of the letters we received from players.

[See all 57 slides in Lithuanian](https://speakerdeck.com/lekevicius/loop-apie-begalini-zaidima-nuo-pradzios-iki-pabaigos)`),
  },
];
const videos = [
  {
    slug: "monstras-uz-kalbos-modeliu-kaukes",
    title: "Monstras už kalbos modelių kaukės",
    link: "https://www.youtube.com/watch?v=ASLFMTJvTvE",
    releasedAt: "2023-06-15",
    description:
      "Ką įsivaizduojame, kai kalbos modelis į mus kreipiasi pirmuoju asmeniu?",
    content: story(
      "Mano pranešimas „Kavinėje Fantastiškoje“ apie didžiuosius kalbos modelius ir tai, kaip lengva už pokalbio lango įsivaizduoti pašnekovą.",
    ),
  },
];
const moments = [
  {
    location: "Vilnius, Lithuania",
    text: "Digging through [old projects](/projects). Found a folder of snowflakes from Christmas 2013.",
  },
];

const index = {
  slug: "drafts",
  title: "Launch drafts",
  description:
    "Local previews. These changes haven’t been published to Strapi.",
  content: story(
    [
      "## Writing",
      ...articles.map((a) => `- [${a.title}](/2026/${a.slug})`),
      "## Pages",
      ...pages.map((p) => `- [${p.title}](/${p.slug})`),
      "## Projects",
      ...projects.map((p) => `- [${p.title}](/${p.slug})`),
      "## Talks and video",
      ...[...talks, ...videos].map((p) => `- [${p.title}](/${p.slug})`),
      "## Interviews",
      "- [Appearances](/appearances)",
    ].join("\n\n"),
  ),
};

function entries<C extends keyof CollectionDataMap>(
  collection: C,
  drafts: Omit<CollectionDataMap[C], keyof StrapiBaseFields>[],
) {
  return drafts.map((draft, i) => {
    const id = `dev-${collection}-${i}`;
    return {
      id,
      collection,
      data: {
        ...draft,
        id: i + 1,
        documentId: id,
        createdAt: previewDate,
        updatedAt: previewDate,
      } as CollectionDataMap[C],
    };
  });
}
export const devContent = {
  articles: entries("articles", articles),
  projects: entries("projects", projects),
  pages: entries("pages", [index, ...pages]),
  appearances: entries("appearances", appearances),
  talks: entries("talks", talks),
  videos: entries("videos", videos),
  moments: entries("moments", moments),
};
