// @ts-check
import { defineConfig } from "astro/config";
import { loadEnv } from "vite";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { ogToS3Bun } from "./src/integrations/og-s3-bun";

const mode = process.env.NODE_ENV ?? "production";
const env = loadEnv(mode, process.cwd(), "");
const siteUrl = env.SITE_URL || "https://lekevicius.com";

const imageDomains = new Set(["lekevicius.nbg1.your-objectstorage.com"]);
for (const value of [env.PUBLIC_STRAPI_ASSET_BASE_URL, env.STRAPI_URL]) {
  if (!value) continue;
  try {
    imageDomains.add(new URL(value).hostname);
  } catch {
    // Environment validation during the build will report an invalid URL.
  }
}

// Never switch the HTML to remote URLs unless this build can publish them.
const publishImages = env.OG_PUBLISH === "true";
if (publishImages) {
  const missing = [
    "OG_BUCKET",
    "S3_ENDPOINT",
    "S3_ACCESS_KEY_ID",
    "S3_SECRET_ACCESS_KEY",
  ].filter((key) => !env[key]?.trim());
  if (missing.length) {
    throw new Error(`OG_PUBLISH requires ${missing.join(", ")}`);
  }
}
const ogS3Integration = publishImages
  ? ogToS3Bun({
      bucket: env.OG_BUCKET,
      endpoint: env.S3_ENDPOINT,
      region: env.S3_REGION ?? "us-east-1",
      accessKeyId: env.S3_ACCESS_KEY_ID,
      secretAccessKey: env.S3_SECRET_ACCESS_KEY,
      prefix: "og/",
      skipIfSameSize: false,
      deleteLocal: true,
    })
  : undefined;

// Keep design comparisons out of the site, feeds and production asset graph.
/** @type {import("astro").AstroIntegration} */
const galleryStudies = {
  name: "gallery-studies",
  hooks: {
    "astro:config:setup"({ command, injectRoute }) {
      if (command === "dev") {
        injectRoute({
          pattern: "/gallery/[topic]/[variant]",
          entrypoint: "./src/gallery/Study.astro",
        });
      }
    },
  },
};

// https://astro.build/config
export default defineConfig({
  site: siteUrl,
  vite: {
    plugins: [tailwindcss()],
  },
  image: {
    domains: [...imageDomains],
    // Strapi returns path-style URLs for larger, multipart uploads.
    remotePatterns: [
      {
        protocol: "https",
        hostname: "nbg1.your-objectstorage.com",
        pathname: "/lekevicius/**",
      },
    ],
  },
  integrations: [sitemap(), galleryStudies, ogS3Integration].filter(Boolean),
});
