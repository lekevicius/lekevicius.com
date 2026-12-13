# lekevicius.com CMS

Use Node 24 and pnpm 12.29.0. Copy `.env.example` to `.env` and replace
the example secrets. Run `pnpm install --frozen-lockfile`, then `pnpm dev`
and create a local administrator on http://localhost:1337/admin.

Without database or bucket settings, development uses SQLite in `.tmp`
and local media in `public/uploads`. Set `S3_BUCKET` and the matching
credentials, region and endpoint to use object storage.

For a separate Postgres environment use `docker compose up --build`.
This builds the checked-out app. Postgres 17 initializes the configured
database on the first start of an empty volume. Existing databases retain
their credentials and data. Keep Compose local and supply real secrets
before connecting to other services.

Before upgrading a deployed instance, back up Postgres and media, test
the upgrade on a copy, and verify permissions, scheduled publishing and
uploads. Do not start the new image against the only copy of a database.

## Verifying dependency updates

Run `pnpm install --frozen-lockfile`, `pnpm audit` and `pnpm build`. Review the
scoped overrides in `pnpm-workspace.yaml` on each Strapi upgrade. Remove each
override once its parent accepts a patched version. The koa-session patch
selects Zod's v3 compatibility API for callback schemas in both module formats.

Strapi 5.66 declares a React Router 6 peer range. The patched 7.x router
produces a peer warning. Test the production admin build in a browser with
a disposable database. Sign in, open Content Manager, create and publish a
project, save a new draft, reload the editor and open Media Library.

## Checking a release

- Compare content, relationships, files, users, webhooks and API token
  fields before and after restoring and migrating an isolated Postgres copy.
- Retain the previous image, service configuration and a fresh database
  dump from the same point in time. Keep uploaded objects backed up separately.
- Deploy the tested, versioned image to the CMS service only. Check
  `/_health`, `/admin/` and authenticated content requests before rebuilding Astro.
- Compare the default projects response with `meta.pagination.total`.
  Explicitly requesting a small page size should still return the requested
  page. Astro checks the unique count across all batches.
