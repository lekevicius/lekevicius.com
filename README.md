# lekevicius.com

This repository contains the lekevicius.com v8 website and the Strapi CMS that
provides its content.

Start with the [launch review](docs/launch.md) and [site guide](packages/site/README.md).
The site reads published entries from Strapi. Keep editorial drafts in the CMS.
Use the [gallery editing guide](packages/site/README.md#gallery-pages) to update People, Media and Gear.

## Repository layout

```text
.
└── packages/
    ├── admin/   # Strapi 5 CMS
    └── site/    # Astro 7 website
```

The projects keep their existing package managers and lockfiles:

- `packages/site/` uses Bun 1.4.5.
- `packages/admin/` uses pnpm 12.29.0.

Use Node.js 24 for both projects (see `.node-version`). The publisher plugin
requires Node below 25. Strapi uses TypeScript 5, React 18 and React Router 6.
Astro Check supports TypeScript through 6.

## Setup

Install each project's dependencies from the repository root:

```sh
bun install --cwd packages/site --frozen-lockfile
pnpm --dir packages/admin install --frozen-lockfile
```

To use Strapi, create the environment files that are missing and fill in
the required secrets.

```sh
cp -n packages/site/.env.example packages/site/.env
cp -n packages/admin/.env.example packages/admin/.env
```

The site needs `STRAPI_URL` and `STRAPI_TOKEN` to load CMS content. The
remaining site variables configure its canonical URL, media URLs, and optional
S3-compatible Open Graph image publishing. Strapi documents its full local
configuration in `packages/admin/.env.example`.

Production builds stop when Strapi cannot be reached so an empty site cannot be
deployed accidentally.

## Development

Run the CMS and site in separate terminals:

```sh
bun run dev:admin
bun run dev:site
```

The default local ports are `1337` for Strapi and `4321` for Astro. Running
`bun run dev` starts the site.

Useful root commands:

| Command                | Purpose                                 |
| ---------------------- | --------------------------------------- |
| `bun run build`        | Build the Astro site and Strapi admin   |
| `bun run build:site`   | Type-check and build the site           |
| `bun run build:admin`  | Build the Strapi admin                  |
| `bun run test`         | Check Markdown, pagination and feeds    |
| `bun run verify:site`  | Test and verify a build without uploads |
| `bun run lint`         | Lint the site                           |
| `bun run format:check` | Check site formatting                   |

## Deployment

The Astro site is configured as a Cloudflare Worker with static assets. See the
[Cloudflare deployment guide](docs/cloudflare.md) for the Workers Builds,
`next.lekevicius.com`, Strapi webhook, caching, and image setup.

Strapi can also run with Docker Compose from its package directory:

```sh
cd packages/admin
docker compose up
```

## History

This monorepo continues the original v7 `master` history. The complete,
unsquashed histories of the Astro site and Strapi admin were merged as
additional parents, so their original commit IDs remain valid.

The `archive/v7-all-history` branch retains legacy v7 commits that had become
reachable only through old remote-tracking refs. It exists solely as a history
anchor and is not a development branch.

## License

The website content is licensed under the
[Creative Commons BY-NC-ND 3.0 license](https://creativecommons.org/licenses/by-nc-nd/3.0/).
The design and implementation remain copyrighted. See `LICENSE` for details.
