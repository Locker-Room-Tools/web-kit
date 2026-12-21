---
title: Local installation
description: Install the private Astro package from a local archive and verify the site.
---
Use Node.js 24 and npm. The Web Kit is private. The current workflow uses a local archive to test a site without any registry credentials.

## Pack the kit

Run these commands in the Web Kit repository.

```sh
npm ci
npm run check
npm test
npm pack
```

The archive contains the exported components, CSS, package metadata, README and notice. The Manual and brand assets stay outside it.

## Install in a local site

In a disposable copy of a product's `site/` directory, replace the path with the archive printed by `npm pack`.

```sh
npm install /path/to/locker-room-tools-web-kit-0.0.0.tgz
```

Keep the resulting local file reference out of public branches. A clean checkout on another machine cannot resolve that path.

## Add the theme

Import the shared styles at the top of the site's stylesheet. Set a [product accent](../colors/) for each theme and provide [local fonts](../typography/).

```css
@import '@locker-room-tools/web-kit/theme.css';

:root { --accent: #ff85b4; }
:root[data-theme='light'] { --accent: #ad0044; }
```

## Connect the header

Use the provider once in the head. This example assumes the layout lives next to the site's `theme.css`. Supply [the four local icons](../product-switcher/#assets) before rendering the menu.

```astro
---
import ProductSwitcher from '@locker-room-tools/web-kit/ProductSwitcher.astro';
import ThemeButton from '@locker-room-tools/web-kit/ThemeButton.astro';
import ThemeProvider from '@locker-room-tools/web-kit/ThemeProvider.astro';
import './theme.css';
---
<html lang="en">
  <head>
    <title>Synod</title>
    <ThemeProvider />
  </head>
  <body>
    <header>
      Synod
      <ProductSwitcher current="synod" />
      <ThemeButton />
    </header>
    <slot />
  </body>
</html>
```

## Verify the site

Connect the [Starlight theme controls](../starlight/) and run the site's checks.

```sh
npm run check
npm test
```

Open the overview, change the theme, visit the docs and reload. The same theme should remain selected. Open the product switcher on the changelog and check that the current product leads back to the local overview.
