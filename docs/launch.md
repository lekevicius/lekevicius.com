# Lekevicius v8 launch review

13 December 2026 · Review of the site and published Strapi entries

The [local site](http://localhost:4321/) and builds use published Strapi content. Changes to a draft stay in Strapi until publication. See the [site guide](../packages/site/README.md) for setup.

## Fix before going public

| Priority | Finding                                                                                                                                                                                  | Action                                                                                                                                                                           |
| -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1        | Two of the three feed items look unfinished. The body of `/2025/luxury` is “very hard”. `/2025/bitcoin-end` has 27 characters.                                                           | Finish or unpublish both. Review `/2025/bret-victor` before inviting subscribers. Preserve retained slugs.                                                                       |
| 1        | `/end-of-labor` links to an [unrelated gaming video](https://www.youtube.com/watch?v=HqsoBistLpI). Its body and `/monstras-uz-kalbos-modeliu-kaukes` repeat the same text about tipping. | Find the original recording and notes. Check the [Kavinė Fantastiška recording](https://www.youtube.com/watch?v=ASLFMTJvTvE) against the second entry before linking it.         |
| 1        | Four project pages have AI drafts. Ana has one sentence. The Problemathon date is 18 May in Strapi and 21–23 April in the [event programme](https://problemathon.org/). | Review the four drafts, confirm the date and check artwork, credits and historical links. |
| 2        | The last published Now entry is from September 2025. The restored résumé includes Orb Land as current, the colophon mentions Netlify and humans.txt describes v7 and Gatsby.             | Review the original text for current roles, dates, hosting and credits. Retain the author’s wording when moving content.                                                         |
| 2        | The footer and Contact page use different YouTube handles. The signup form promises a monthly letter.                                                                                    | Confirm the destination and cadence. Test [Buttondown](https://docs.buttondown.com/building-your-subscriber-base) signup, delivery and unsubscribe before sending a first issue. |

## Galleries

[People](http://localhost:4321/people) and [Media](http://localhost:4321/media) use the same directory component. [Gear](http://localhost:4321/gear) uses CSS Grid Lanes with a multi-column fallback. All three are editable [in Strapi](../packages/site/README.md#gallery-pages).

Technology Connections, Bugonia and Home Assistant retain the original recommendations. The 37 other selections are published examples marked _AI draft_. Replace or remove those entries before the public launch. Confirm that the final selections and artwork are suitable for publication.

## Project sources

The [preview](https://next.lekevicius.com/projects/) lists all 39 published projects. On 13 December, ten projects were added and 13 expanded in Strapi. All previous text and images were preserved. Each project has body content. The new entries are grouped with inactive projects until their status and dates are confirmed. Uploaded media can be fetched by URL before publication.

- Room uses the original letter and screenshots. Inlook and Alive use repository descriptions and app text. New Year Times and Vandens Nešėjas use the original sites. Ignorance and Pixel Pipeline use their READMEs. Punctual uses the watchrate specification. Check what shipped before launch.
- Orb Land uses the résumé, Du Bitai the Lithuanian podcast introduction and Problemathon the event wrap-up. Sugar Rush includes the original v2 description. The [festival programme](https://www.vilniusfestivals.lt/wp-content/uploads/2020/02/cad.pdf#page=4) and [academy catalogue](https://www.vda.lt/lt/studiju_programos/bakalauro-ir-vientisuju-studiju-programos/grafinis-dizainas/grafinis-dizainas-bakalauro-studijos-vilnius/alumni/2014) supply the Sound Shapes and Vijual credits.
- Amora, Arturka, Postcards, Pokémon maps, CryptoProof, Spiralflow and October 30 use the original Markdown and artwork from `_previous/lekevicius-columns/src/content/projects`.
- Mr. Word, Sound Shapes, Sugar Rush, System Dynamic and Vijual use `_previous/lekevicius-feed-leftovers/_unused/blocks`. Some older portfolio templates repeat the same unrelated project description. Check the specific project before reusing a block.
- Silent and Tipi draw on the existing site and résumé. Sama uses three launch cards. Nectar uses its deck tagline and an interface mockup. The extension, Number.Bar, AnyTool, Kinetic and Metope use existing product text and examples.
- [Galaxis](https://next.lekevicius.com/galaxis/), [SpaceSizer](https://next.lekevicius.com/space-sizer/), [Infinite Sunsets](https://next.lekevicius.com/infinite-sunsets/) and [Sniegas.net](https://next.lekevicius.com/sniegas/) contain italic text tagged **AI draft**. Replace or explicitly approve the wording before the public launch. Keep the same separation for any new material.
- Use the [project artwork board](https://www.figma.com/design/4mvJEbQIuStLSdkBsrNdcU/JL?node-id=4558-155) to check icons, spelling and other candidates. The older portfolio source material stays outside the site.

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

1. Strapi 5.66.0 is live on Node 24. The 13 December upgrade was rehearsed on an isolated restore of Postgres 17. All seven published collections and 126 media records matched the pre-deployment checksums. Keep the matching database dump, upload backup and former image available for recovery. Check a fresh upload and a scheduled publication before launch.
2. Review all published entries labelled AI draft in Strapi. Match block order, alt text, captions and credits to the originals. Check slugs across projects, talks, videos and pages because they share a URL space. Use a read-only CMS token for site builds. Keep write credentials separate.
3. Check dates before making links permanent. The page, RSS GUID and JSON ID use the UTC year of Strapi `createdAt`. The current model has no separate editorial date. Creating a post in January puts it under `/2027/`. Check every dated link before mailing. If backdating is important, introduce a stable editorial date before launch and preserve existing URLs.
4. Use the [Cloudflare setup](cloudflare.md) for Git builds from `master` and a secret Strapi deploy hook. Git and Strapi publish builds were verified on 13 December. Test media replacement and unpublishing on the preview before launch. Record the previous working Worker version. Use `PUBLIC_ROBOTS=noindex, nofollow` for preview. Confirm the final hostname, indexability, canonical URLs, sitemap and share images on the public build.
5. Run `bun run verify:site` against the intended CMS. Inspect the built site via Wrangler. Check the URLs below after deployment, including their response types. Confirm keyboard navigation, the actual video and form, then send a test issue with the final links before the first mailing.

## Feed and route checks

The two feeds contain all published **articles** after fetching every Strapi page. The original Sliding Screens article, projects, talks and appearances stay out. The [Astro RSS recipe](https://docs.astro.build/en/recipes/rss/), [JSON Feed 1.1](https://www.jsonfeed.org/version/1.1/) and [MacStories feed](https://www.macstories.net/feed/json/) informed the review. The formats share dates, identifiers, full HTML and absolute links. JSON also includes plain text and optional cover art. RSS and JSON links appear in each page head.

[Bun Markdown](https://bun.com/docs/runtime/markdown) renders CMS Markdown for pages and feeds. Its API is still marked unstable. Keep the runtime pinned and rerun the rendering tests when upgrading. Parsed HTML is sanitized before use. Sliding Screens Pattern and the colophon use Astro’s Markdown handling.

| Path                                                   | Expected result on the Worker                |
| ------------------------------------------------------ | -------------------------------------------- |
| `/journal`, `/journal/2015/02/19/japan-design-trends/` | Redirect to `/writing`                       |
| `/journal/2015/02/08/sliding-screens-pattern/`         | Redirect to `/2015/sliding-screens-pattern`  |
| `/feed.xml`, `/feed-articles.xml`                      | Identical RSS XML, `application/rss+xml`     |
| `/feed.json`, `/feed/json/index.json`                  | Identical JSON Feed, `application/feed+json` |
| `/projects/infinite-loop/`                             | Permanent redirect to `/loop`                |
| `/drafts`, `/gallery/people/1`                         | 404 on a production build                    |

The site reads every Strapi page and checks the unique count against the reported total. The upgraded CMS returned all 39 projects by default. An explicit second page of 20 returned the remaining 19. The preview returned all 39 project pages and 70 project images.

The local production build verified 59 HTML files and three published articles in both feeds. Offline tests verify that all 40 articles from two pages reach the feeds and all 1,007 project records from eleven pages reach the site. A real feed-reader subscription and public-host cache refresh still need checking at cutover.

## Later

Keep footnotes, an album model, a lightbox and the logo lighting experiment for a later release. The Pokémon maps and snowflakes are useful test cases for a gallery. Start with keyboard navigation, zoom, captions and a direct link to each full-size image.
