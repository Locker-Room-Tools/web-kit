---
title: llms.txt
description: Generate a Markdown index of Starlight documentation from the docs collection.
---

[Open this Manual’s llms.txt](/llms.txt) to see the generated index. Each link uses the page title and, when available, its description. The file contains no article bodies.

## Enable the index

Add `llms()` alongside Starlight in `astro.config.mjs`. Set `site` to your public origin so links work outside the site.

```js
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { llms } from '@locker-room-tools/web-kit/llms';

export default defineConfig({
  site: 'https://example.org',
  integrations: [
    starlight({ title: 'Example' }),
    llms(),
  ],
});
```

Run `npm run build` and inspect `dist/llms.txt`. With `base: '/project/'`, the file is served at `https://example.org/project/llms.txt`. The integration owns this route. Remove any existing static copy before enabling it.

## What gets listed

The integration reads the Starlight `docs` collection and uses entry IDs for paths, including custom loader IDs. It sorts links by title and uses the site hostname as the heading. A page without a description gets a link only.

Drafts, the `404` entry and pages with a `robots` meta tag set to `noindex` or `none` in frontmatter are skipped. Hiding a page in the sidebar does not exclude it. Global head overrides and runtime redirects are not inspected.

Pages outside the collection, including live previews and separate changelog routes, stay out of the index. Rebuild the site after editing documentation.
