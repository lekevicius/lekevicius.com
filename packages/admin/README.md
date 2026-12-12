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
