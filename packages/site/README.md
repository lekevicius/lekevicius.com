# Lekevicius v8 · website

Use Bun 1.4.5 and Node 24. From this directory run `bun install --frozen-lockfile` and `bun run dev`. The usual address is [localhost:4321](http://localhost:4321/).

## Reviewing content

- [Launch drafts](http://localhost:4321/drafts) lists the local work. Leave `STRAPI_URL` unset or run `STRAPI_URL='' bun run dev` for a standalone preview.
- With a read token and `STRAPI_URL`, the preview includes published content. Local entries replace matching slugs in their own collection. Interviews match by URL. To see the CMS version, restart with `DEV_DRAFTS=false bun run dev`.
- After changing modes, restart the server, including any running background instance. Use `bunx --bun astro dev status` and `bunx --bun astro dev stop` to manage it.
- Edit drafts in [src/content/drafts](src/content/drafts) and [devContent.ts](src/content/devContent.ts). Their artwork is in [src/assets/dev-content](src/assets/dev-content). Keep the original media, caption and alt text together when adding a block in Strapi. Local preview dates are illustrative.
- The [journal](src/content/journal) uses the original date and slug in each filename. Its historical entries are published with the site. They stay out of the new-article feed.
- The [launch review](../../docs/launch.md) lists editorial decisions and the sources behind the drafts.

## Verifying changes

`bun run test` runs offline. `bun run verify` needs read access to published Strapi content and its schema. It runs tests, type checking and the static build with uploads disabled, then checks the two feeds and aliases, local navigation, share images and archive links. Use `bunx wrangler dev` after that build to check redirects and response headers from `dist`.

Production builds use the CMS, archive and static pages. They skip all local drafts. Astro optimizes imported images locally. Relative Strapi media paths resolve against `PUBLIC_STRAPI_ASSET_BASE_URL` or `STRAPI_URL`. By default the Worker serves generated share images from `/og/`. Only builds with `OG_PUBLISH=true` upload them to object storage.

See the [repository setup](../../README.md) and [Cloudflare deployment guide](../../docs/cloudflare.md) for credentials and deployment settings.
