---
title: Installation
description: Install LRT Web Kit from npm and try the theme switcher in Astro.
---
Use Node.js 24 and an Astro project with `astro@^7.5.2`. Starlight is optional. Run this in the directory containing your site's `package.json`.

```sh
npm install @locker-room-tools/web-kit
```

## Try the theme switcher

Create `src/pages/theme.astro`. This example uses system fonts and works without any product artwork.

```astro
---
import ThemeProvider from '@locker-room-tools/web-kit/ThemeProvider.astro';
import ThemeButton from '@locker-room-tools/web-kit/ThemeButton.astro';
import '@locker-room-tools/web-kit/theme.css';
---
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width" />
    <title>Theme preview</title>
    <ThemeProvider />
  </head>
  <body>
    <h1>Theme preview</h1>
    <ThemeButton />
  </body>
</html>

<style>
  body {
    --accent: light-dark(#074aca, #80caff);
    background: var(--base);
    color: var(--ink);
    font-family: system-ui, sans-serif;
  }
</style>
```

Run `npm run dev` and open `/theme/` on the default Astro development server. Change the theme and reload. Your choice should persist.

## Integrate with your site

Move [ThemeProvider](../theme-provider/) into the shared layout's head and add [ThemeButton](../theme-button/) to the header. Import the stylesheet once, then choose your [accent colors](../colors/) and [fonts](../typography/).

For documentation sites, connect the [Starlight overrides](../starlight/). If you use the [product switcher](../product-switcher/#assets), supply its icons locally.
