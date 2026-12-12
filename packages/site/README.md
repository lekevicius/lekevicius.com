# Lekevicius v8 · website

Use Bun 1.4.5 and Node 24. From this directory run `bun install --frozen-lockfile` and `bun run dev`. The usual address is [localhost:4321](http://localhost:4321/).

## Reviewing content

- Set `STRAPI_URL` and a read-only `STRAPI_TOKEN` to see the same published content as a build. Restart Astro after changing environment variables. Without a CMS connection, development can show static pages but collections may be empty.
- Manage drafts in Strapi. Preserve existing text, captions and credits. Where no copy exists, label suggested text **AI draft** and italicize it. Keep it unpublished for review.
- Compare [People](http://localhost:4321/gallery/people/1), [Media](http://localhost:4321/gallery/media/1) and [Gear](http://localhost:4321/gallery/gear/1) using the tabs on each study. These routes exist only in Astro dev. They leave the published page URLs and content alone.
- The [gallery studies](src/gallery) use illustrative selections. [Artwork sources](src/gallery/artwork.json) are remote by default. Local copies with matching filenames in `.gallery-art/` take precedence. Review image rights before using any example in the site.
- The [journal](src/content/journal) uses the original date and slug in each filename. Its historical entries are published with the site. They stay out of the new-article feed.
- The [launch review](../../docs/launch.md) lists editorial decisions and the sources behind the drafts.

## Verifying changes

`bun run test` runs offline. `bun run verify` needs read access to published Strapi content and its schema. It runs tests, type checking and the static build with uploads disabled, then checks the two feeds and aliases, local navigation, share images and archive links. Use `bunx wrangler dev` after that build to check redirects and response headers from `dist`.

Production builds use the CMS, archive and static pages. They skip all local drafts. Astro optimizes imported images locally. Relative Strapi media paths resolve against `PUBLIC_STRAPI_ASSET_BASE_URL` or `STRAPI_URL`. By default the Worker serves generated share images from `/og/`. Only builds with `OG_PUBLISH=true` upload them to object storage.

See the [repository setup](../../README.md) and [Cloudflare deployment guide](../../docs/cloudflare.md) for credentials and deployment settings.
