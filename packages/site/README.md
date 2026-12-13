# Lekevicius v8 · website

Use Bun 1.4.5 and Node 24. From this directory run `bun install --frozen-lockfile` and `bun run dev`. The usual address is [localhost:4321](http://localhost:4321/).

## Reviewing content

- Set `STRAPI_URL` and a read-only `STRAPI_TOKEN` to see the same published content as a build. Restart Astro after changing environment variables. Without a CMS connection, development can show static pages but collections may be empty.
- Manage drafts in Strapi. Preserve existing text, captions and credits. Where no copy exists, label suggested text **AI draft** and italicize it. The label stays visible after publication. Remove it only when the author has reviewed the text.
- [Sliding Screens Pattern](src/content/sliding-screens-pattern/index.md) retains the original date and diagrams. Its entry on [Writing](http://localhost:4321/writing) links to the standalone article. The feeds still contain only Strapi articles.

## Gallery pages

Edit [People](http://localhost:4321/people), [Media](http://localhost:4321/media) and [Gear](http://localhost:4321/gear) in [Strapi Pages](https://admin.lekevicius.com/admin/content-manager/collection-types/api::page.page). Each card is a Slide block. Reorder the blocks to change the reading order. For People and Media, a Rich Text block with a heading such as `## Movies` starts a group.

1. Choose a picture in the Slide block. Use a portrait, a poster or an album or book cover for the directories. Gear hardware needs a tightly framed image with a transparent background. Software icons share a rounded square mask.
2. On the first line of the Slide text, enter the title as a Markdown link. A plain title works for entries without a destination.
3. On the next line, add a short credit. On Gear, prefix it with `Hardware · ` or `Software · ` to choose the image treatment.
4. Leave a blank line and write the note. For example, the original Gear entry looks like this.

```md
[Home Assistant](https://www.home-assistant.io/)
Software · Automation

my smart home central nervous system
```

The site reads published entries at build time. Restart an already running dev server to refresh its content. [GalleryCard](src/components/GalleryCard.astro) frames the six Apple Store images to compensate for the transparent margins in those particular files.

## Verifying changes

`bun run test` runs offline. `bun run verify` needs read access to published Strapi content and its schema. It runs tests, type checking and the static build with uploads disabled, then checks the two feeds and aliases, local navigation, share images and Writing links. Use `bunx wrangler dev` after that build to check redirects and response headers from `dist`.

Production builds use published CMS entries and static pages. Astro optimizes imported images locally. Relative Strapi media paths resolve against `PUBLIC_STRAPI_ASSET_BASE_URL` or `STRAPI_URL`. By default the Worker serves generated share images from `/og/`. Only builds with `OG_PUBLISH=true` upload them to object storage.

See the [repository setup](../../README.md) and [Cloudflare deployment guide](../../docs/cloudflare.md) for credentials and deployment settings.
