# Lekevicius v8 launch review

12 December 2026 · Local review of the site, archive and published Strapi entries

The [local site](http://localhost:4321/) and builds use published Strapi content. Changes to a draft stay in Strapi until publication. See the [site guide](../packages/site/README.md) for setup.

## Fix before going public

| Priority | Finding                                                                                                                                                                                  | Action                                                                                                                                                                           |
| -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1        | Two of the three feed items look unfinished. The body of `/2025/luxury` is “very hard”. `/2025/bitcoin-end` has 27 characters.                                                           | Finish or unpublish both. Review `/2025/bret-victor` before inviting subscribers. Preserve retained slugs.                                                                       |
| 1        | `/end-of-labor` links to an [unrelated gaming video](https://www.youtube.com/watch?v=HqsoBistLpI). Its body and `/monstras-uz-kalbos-modeliu-kaukes` repeat the same text about tipping. | Find the original recording and notes. Check the [Kavinė Fantastiška recording](https://www.youtube.com/watch?v=ASLFMTJvTvE) against the second entry before linking it.         |
| 1        | Orb Land, Du Bitai and Problemathon have empty bodies. Ana has one sentence.                                                                                                             | Complete the original records. Confirm dates, credits, artwork and current links. Check the [event dates](https://problemathon.org/) against the CMS date.                       |
| 2        | The last published Now entry is from September 2025. The restored résumé includes Orb Land as current, the colophon mentions Netlify and humans.txt describes v7 and Gatsby.             | Review the original text for current roles, dates, hosting and credits. Retain the author’s wording when moving content.                                                         |
| 2        | The footer and Contact page use different YouTube handles. The signup form promises a monthly letter.                                                                                    | Confirm the destination and cadence. Test [Buttondown](https://docs.buttondown.com/building-your-subscriber-base) signup, delivery and unsubscribe before sending a first issue. |

## Gallery studies

Run `bun run dev` at the repository root. The study links switch sections and layouts within the existing page grid. The ordinary People, Media and Gear routes keep their Strapi entries.

| Section | Grouped                                             | Filterable                                          | Selectable detail                                   |
| ------- | --------------------------------------------------- | --------------------------------------------------- | --------------------------------------------------- |
| People  | [Portraits](http://localhost:4321/gallery/people/1) | [Directory](http://localhost:4321/gallery/people/2) | [Profiles](http://localhost:4321/gallery/people/3)  |
| Media   | [Shelves](http://localhost:4321/gallery/media/1)    | [Notes](http://localhost:4321/gallery/media/2)      | [Cover wall](http://localhost:4321/gallery/media/3) |
| Gear    | [By use](http://localhost:4321/gallery/gear/1)      | [Masonry](http://localhost:4321/gallery/gear/2)     | [Kit](http://localhost:4321/gallery/gear/3)         |

Technology Connections, Bugonia and Home Assistant retain the published notes. Extra selections and italic notes demonstrate layouts. They imply no endorsement or ownership. Confirm selections and permission to use artwork before moving a layout to a public page.

## Project sources

On 12 December, 23 new **unpublished** Strapi projects were checked against their import sources. The six previously published projects were left intact. Seven entries have only a short description and icon. Imported dates, old links, spelling and credits still need editorial review. Strapi uploads can be fetched by URL before the entry is published.

- Amora, Arturka, Postcards, Pokémon maps, CryptoProof, Spiralflow and October 30 use the original Markdown and artwork from `_previous/lekevicius-columns/src/content/projects`.
- Mr. Word, Sound Shapes, Sugar Rush, System Dynamic and Vijual use `_previous/lekevicius-feed-leftovers/_unused/blocks`. Some older portfolio templates repeat the same unrelated project description. Check the specific project before reusing a block.
- Silent and Tipi draw on the existing site and résumé. Sama uses its launch cards. Nectar uses its deck cover. The extension, Number.Bar, AnyTool, Kinetic and Metope draw on existing manifest and website text.
- Infinite Sunsets and Sniegas.net contain italic text tagged **AI draft**. Replace or explicitly approve the wording before publication. Keep the same separation for any new material.
- Use the [project artwork board](https://www.figma.com/design/4mvJEbQIuStLSdkBsrNdcU/JL?node-id=4558-155) to check icons, spelling and other candidates. The [nine journal entries](../packages/site/src/content/journal) retain the original dated archive URLs.

## Writing leads

The earlier generated articles and letter have been retired. Check these sources against the author's own notes before preparing new material.

- [Loop slides 29–30](https://speakerdeck.com/lekevicius/loop-apie-begalini-zaidima-nuo-pradzios-iki-pabaigos) for the highest level and total plays. Separate estimates from measurements.
- The Pokémon maps archive for original locations, species, captions and sightings.
- [QR generator](https://qr.jonas.zip/) for the existing Nicer QR Codes project. Check the older `qr.ve` address and the relationship to Qurvy.
- [The 2021 App Clip Codes question](https://news.ycombinator.com/item?id=29214386), [Apple’s design notes](https://developer.apple.com/design/human-interface-guidelines/app-clips) and Olivier Poitrey’s [test vectors](https://github.com/rs/appclipcode/blob/main/appclipcode_test.go) and [format notes](https://github.com/rs/appclipcode/blob/main/doc/SPEC.md).

### Appearances

Compare these candidates with [Appearances](http://localhost:4321/appearances). Confirm each date and start time with the publisher.

- 18 April 2026 · [LRT on creative work in advertising and film](https://www.lrt.lt/mediateka/irasas/2000670119/nuo-reklamu-iki-kino-aiksteles-ar-dirbtinis-intelektas-gales-vadintis-menininku)
- 19 March 2026 · [Laba diena, Lietuva on older technology](https://www.lrt.lt/mediateka/irasas/2000683107/specialistas-apie-senuju-technologiju-sugrizima-dabar-statuso-simbolis-laidines-ausines)
- 10 February 2026 · [Labas rytas, Lietuva on digital literacy with Jūratė Šovienė](https://www.lrt.lt/mediateka/irasas/2000646012/labas-rytas-lietuva)
- 22 September 2025 · [Tapk Geresniu, episode 101](https://tapkgeresniu.lt/laida/8lWquIRu-FA)

One more lead is [Kūno kultūra on LRT](https://www.lrt.lt/radioteka/irasas/2000758072/kunas-geismas-ir-algoritmai-kaip-technologijos-perima-seksualumo-kontrole). Confirm the date and segment before adding it.

## From preview to launch

Treat 1 January 2027 as a proposed date. No launch, deployment or email has been scheduled.

1. Back up the current CMS database and media. Rehearse the Strapi upgrade on a copy. The local container passed a fresh SQLite health check. Production migrations, Postgres connectivity and remote media uploads still need a rehearsal. Keep Postgres 17 until its volume has a tested major-version migration.
2. Review the unpublished records in Strapi. Match block order, alt text, captions and credits to the originals. Check slugs across projects, talks, videos and pages because they share a URL space. Use a read-only CMS token for site builds. Keep write credentials separate.
3. Check dates before making links permanent. The page, RSS GUID and JSON ID use the UTC year of Strapi `createdAt`. The current model has no separate editorial date. Creating a post in January puts it under `/2027/`. Check every dated link before mailing. If backdating is important, introduce a stable editorial date before launch and preserve existing URLs.
4. Use the [Cloudflare setup](cloudflare.md) for Git builds from `master` and a secret Strapi deploy hook. Verify a Git change, a CMS publish, a media replacement and an unpublish on a preview. Record the previous working Worker version. Use `PUBLIC_ROBOTS=noindex, nofollow` for preview. Confirm the final hostname, indexability, canonical URLs, sitemap and share images on the public build. The hook and production settings have not been verified.
5. Run `bun run verify:site` against the intended CMS. Inspect the built site via Wrangler. Check the URLs below after deployment, including their response types. Confirm keyboard navigation, the actual video and form, then send a test issue with the final links before the first mailing.

## Feed and route checks

The two feeds contain the newest 30 **articles** after fetching every Strapi page. Historical journal posts, projects, talks and appearances stay out. The [Astro RSS recipe](https://docs.astro.build/en/recipes/rss/), [JSON Feed 1.1](https://www.jsonfeed.org/version/1.1/) and [MacStories feed](https://www.macstories.net/feed/json/) informed the review. The formats share dates, identifiers, full HTML and absolute links. JSON also includes plain text and optional cover art. RSS and JSON links appear in each page head.

[Bun Markdown](https://bun.com/docs/runtime/markdown) renders CMS Markdown for pages and feeds. Its API is still marked unstable. Keep the runtime pinned and rerun the rendering tests when upgrading. Parsed HTML is sanitized before use. The historical journal and colophon use Astro’s Markdown handling.

| Path                                                   | Expected result on the Worker                                |
| ------------------------------------------------------ | ------------------------------------------------------------ |
| `/journal`, `/journal/2015/02/19/japan-design-trends/` | Journal index and individual entry after slash normalization |
| `/feed.xml`, `/feed-articles.xml`                      | Identical RSS XML, `application/rss+xml`                     |
| `/feed.json`, `/feed/json/index.json`                  | Identical JSON Feed, `application/feed+json`                 |
| `/projects/infinite-loop/`                             | Permanent redirect to `/loop`                                |
| `/drafts`, `/gallery/people/1`                         | 404 on a production build                                    |

The local production build verified 35 HTML files and three published articles in both feeds. An offline test exercised two pages of 20 entries and the 30-item limit. A real feed-reader subscription and public-host cache refresh still need checking at cutover.

## Later

Keep footnotes, an album model, a lightbox and the logo lighting experiment for a later release. The Pokémon maps and snowflakes are useful test cases for a gallery. Start with keyboard navigation, zoom, captions and a direct link to each full-size image.
