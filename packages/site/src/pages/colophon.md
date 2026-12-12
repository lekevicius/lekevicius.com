---
layout: ../layouts/MarkdownPage.astro
title: Colophon
description: How I made the eighth version of this site.
---

## Two places to write

For new posts I use a self-hosted copy of [Strapi](https://strapi.io/). The [old journal](/journal) lives in the repository as a handful of Markdown files. You can still follow a link from 2015 all the way to [a very short post about Japanese web design](/journal/2015/02/19/japan-design-trends/).

[Astro](https://astro.build/) turns both sources into static pages. I use [Bun](https://bun.com/docs/runtime/markdown) to render the Markdown from Strapi. The same renderer makes the articles you get in [RSS](/feed.xml) and [JSON Feed](/feed.json). You can read the whole thing in your feed reader.

## Type and colour

I drew the layouts in Figma. The text you’re reading is set in Amarna, with Inter for headings, Bitcount Prop Single for the little section labels and IBM Plex Mono for code. The font files come from this site.

The colour behind the page is a WebGL shader with a layer of grain. It started with a gradient I liked on Stripe’s website.

## Elsewhere

[Plausible](https://plausible.io/) counts visits. [Buttondown](https://buttondown.com/lekevicius) handles the newsletter.

You can [read the source on GitHub](https://github.com/lekevicius/lekevicius.com). The writing is available under [CC BY-NC-ND 3.0](https://creativecommons.org/licenses/by-nc-nd/3.0/). I reserve the rights to the code and design.
