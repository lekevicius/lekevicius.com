# Lekevicius v8 launch review

12 December 2026 · Local review of the site, archive and published Strapi entries

**Start with [the first letter](http://localhost:4321/newsletter-1).** It ties together a number from the Loop slides, a map of London drawn by ducks and the Christmas snowflakes. The [draft index](http://localhost:4321/drafts) has the rest. Use `bun run dev` from the repository root. See the [site guide](../packages/site/README.md) for a CMS-free preview.

My suggested first release is the profile, résumé, current work, Loop, maps, Postcards, Nicer QR Codes, the four interviews and the writing linked from the letter. Keep the two short code articles for follow-up issues if needed. The site already has enough material for a launch. The main risk is publishing unfinished CMS entries alongside it.

## Fix before going public

These findings describe the published records that a production build consumed. Local previews replace some of them in development. No CMS records were changed.

| Priority | Finding                                                                                                                                                                                          | Action                                                                                                                                                                                                                                                                                                                                             |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1        | The production feed contains just three articles. The entire body of `/2025/luxury` is “very hard”. `/2025/bitcoin-end` has 27 characters.                                                       | Finish or unpublish both. Read through `/2025/bret-victor` before inviting subscribers. Keep the slugs of any retained posts.                                                                                                                                                                                                                      |
| 1        | `/end-of-labor` links to an [unrelated gaming video](https://www.youtube.com/watch?v=HqsoBistLpI). Its body and that of `/monstras-uz-kalbos-modeliu-kaukes` repeat the same text about tipping. | Remove that recording link or supply the real one. Replace both bodies separately. Review the [LOGIN slide draft](http://localhost:4321/end-of-labor) and [Kavinė Fantastiška recording](https://www.youtube.com/watch?v=ASLFMTJvTvE). Check the recording date and use a still from the right video.                                              |
| 1        | Orb Land, Du Bitai and Problemathon have empty bodies. Ana has one sentence. Gear, Media and People share a placeholder image and have little copy.                                              | Replace the empty entries in place. Keep only the recommendations you personally endorse. Hide any page you skip from navigation and recheck incoming links.                                                                                                                                                                                       |
| 2        | The latest published Now entry is from September 2025. The local version is a suggestion about the snowflake archive.                                                                            | Write one current sentence when launching. Confirm current roles, the dates on the [résumé](http://localhost:4321/resume) and the weekly podcast schedule.                                                                                                                                                                                         |
| 2        | The footer and Contact page point to different YouTube handles. The signup form promises a monthly letter.                                                                                       | Choose which of `@ThoughtTechs`, `@JonasLekevicius` and `@FromFirstPrinciples` to feature. Check the email, public key and messaging destinations. Confirm the cadence and use a test address for [Buttondown](https://docs.buttondown.com/building-your-subscriber-base) confirmation, delivery and unsubscribe. No signup or send was performed. |

## Writing and source notes

The new work is editable first-person copy. Check the recollections, opinions and descriptions of your role before publishing. Numbers from old projects describe their period. They are not current measurements.

| Preview                                                                                | Evidence and editorial note                                                                                                                                                                                                                                                                                                                                                                     |
| -------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Somebody got to level 34,461](http://localhost:4321/2026/level-34461)                 | [Penketai talk](https://speakerdeck.com/lekevicius/loop-apie-begalini-zaidima-nuo-pradzios-iki-pabaigos), slides 29–30. The highest level reached and total plays come from the deck. Hours played are explicitly an estimate.                                                                                                                                                                  |
| [Where Psyduck lived](http://localhost:4321/2026/where-psyduck-lived)                  | Three original heat maps from the Pokémon archive. Check the species, map captions and location names against the originals. The maps reflect the sightings collected.                                                                                                                                                                                                                          |
| [The hairline through a QR code](http://localhost:4321/2026/a-line-through-a-qr-code)  | The existing Nicer QR Codes entry and the [working generator](https://qr.jonas.zip/). Verify the description of the SVG implementation. The older `qr.ve` address did not resolve during review.                                                                                                                                                                                                |
| [Eight characters for the price of one bit](http://localhost:4321/2026/app-clip-codes) | Your [2021 question](https://news.ycombinator.com/item?id=29214386), [Apple’s design notes](https://developer.apple.com/design/human-interface-guidelines/app-clips), and Olivier Poitrey’s [test vectors](https://github.com/rs/appclipcode/blob/main/appclipcode_test.go) and [format notes](https://github.com/rs/appclipcode/blob/main/doc/SPEC.md). The encoder is credited to its author. |

### Appearances

[Preview the interviews](http://localhost:4321/appearances). The short Lithuanian headings describe the segment. The links go to the publisher. Add a start time where only the full programme is available.

- 18 April 2026 · [LRT on creative work in advertising and film](https://www.lrt.lt/mediateka/irasas/2000670119/nuo-reklamu-iki-kino-aiksteles-ar-dirbtinis-intelektas-gales-vadintis-menininku)
- 19 March 2026 · [Laba diena, Lietuva on older technology](https://www.lrt.lt/mediateka/irasas/2000683107/specialistas-apie-senuju-technologiju-sugrizima-dabar-statuso-simbolis-laidines-ausines)
- 10 February 2026 · [Labas rytas, Lietuva on digital literacy with Jūratė Šovienė](https://www.lrt.lt/mediateka/irasas/2000646012/labas-rytas-lietuva)
- 22 September 2025 · [Tapk Geresniu, episode 101](https://tapkgeresniu.lt/laida/8lWquIRu-FA)

One more lead is [Kūno kultūra on LRT](https://www.lrt.lt/radioteka/irasas/2000758072/kunas-geismas-ir-algoritmai-kaip-technologijos-perima-seksualumo-kontrole). Confirm the date and segment before adding it.

### Projects and pages

[Twenty project drafts](../packages/site/src/content/drafts/projects.ts) use local images. The [page drafts](../packages/site/src/content/drafts/pages.ts) cover Profile, People, Gear, Media and the first letter. The homepage, résumé, colophon and humans.txt live directly in the repository and will ship with the next build.

| Material                                                   | Where to check                                                                                                                                                                                                                                                                                                                                           |
| ---------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Profile, Loop and early work                               | Local `_previous/v7/src/content/profile`, `_previous/v7/src/content/loop`, the older résumé and the published CMS entries. Preserve the longer original profile as a reference.                                                                                                                                                                          |
| Amora, Arturka, Postcards, Pokémon maps, CryptoProof       | `_previous/lekevicius-columns/src/content/projects` and the older illustrations. Some old entries reused unrelated copy, so compare against the assets.                                                                                                                                                                                                  |
| Mr. Word, Sound Shapes, Sugar Rush, System Dynamic, Vijual | `_previous/lekevicius-feed-leftovers/_unused/blocks`. Verify dates, surviving downloads and rights to reuse third-party artwork.                                                                                                                                                                                                                         |
| Silent, Orb Land, Ana, Du Bitai, Tipi and CUBE3            | Existing site and CMS text, [Silent](https://silent.app/), [Jonas on Du Bitai](https://dubitai.com/jonas/), the [patent inventor list](https://patents.google.com/patent/US11902435B1/en) and résumé. Check current status and collaborators.                                                                                                            |
| Chat to Markdown, Problemathon, Sama                       | The local `../chat-extract/README.md` describes the extension. Confirm the public name and distribution URL. [Problemathon](https://problemathon.org/) lists the event on 21–23 April 2023, while the CMS date is 18 May. [Sama’s publication](https://medium.com/sama-blog/about) supports an editorial connection. Confirm your specific product role. |
| Infinite Sunsets and Nectar                                | Only artwork surfaced in `data/project-images` and the old logo collection. Keep these out of the public grid until you have a date, an image of the work itself and a sentence on what you made.                                                                                                                                                        |

The archive directories above are local source material. All assets required for the dev previews are checked in under [dev-content](../packages/site/src/assets/dev-content). The [nine journal entries](../packages/site/src/content/journal) came from `_previous/lekevicius-v7/src/pages/journal`. Their original outgoing links may have aged.

## From preview to launch

Treat 1 January 2027 as a proposed date. No launch, deployment or email has been scheduled.

1. Back up the current CMS database and media. Rehearse the Strapi upgrade on a copy. The local container passed a fresh SQLite health check. Production migrations, Postgres connectivity and remote media uploads still need a rehearsal. Keep Postgres 17 until its volume has a tested major-version migration.
2. Review drafts and create or update **unpublished** Strapi records. For an existing slug, edit the original record. Match the block order, alt text, captions and credits in the source files. Keep the letter in Buttondown and the draft index local. Check project, talk, video and page slugs together because they share the same URL space.
3. Check dates before making links permanent. The page, RSS GUID and JSON ID use the UTC year of Strapi `createdAt`. The current model has no separate editorial date. Creating a post in January puts it under `/2027/`. Recheck every `/2026/` link in the projects and letter. If backdating is important, introduce a stable editorial date before launch and preserve existing URLs.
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
| `/drafts`                                              | 404 on a production build                                    |

The local production build verified 35 HTML files and three published articles in both feeds. An offline test exercised two pages of 20 entries and the 30-item limit. A real feed-reader subscription and public-host cache refresh still need checking at cutover.

## Later

Keep footnotes, an album model, a lightbox and the logo lighting experiment for a later release. The Pokémon maps and snowflakes are useful test cases for a gallery. Start with keyboard navigation, zoom, captions and a direct link to each full-size image.
