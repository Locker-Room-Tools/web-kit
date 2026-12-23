# LRT Web Kit

Astro components for product pages, installation guides and changelogs. Use the same theme across a landing page and Starlight documentation, or import just the components you need.

[npm](https://www.npmjs.com/package/@locker-room-tools/web-kit) · [Component manual](https://kit.lockertools.org/) · [Examples](https://kit.lockertools.org/examples/) · [API reference](https://kit.lockertools.org/api-reference/) · [Issues](https://github.com/Locker-Room-Tools/web-kit/issues)

## [Install](https://kit.lockertools.org/installation/)

In an Astro project with `astro@^7.5.2`, run

```sh
npm install @locker-room-tools/web-kit
```

Starlight is optional. Import each component from its own `.astro` path.

Upgrading from 0.1.1? See the [migration guide](https://kit.lockertools.org/migration/) and [changelog](https://github.com/Locker-Room-Tools/web-kit/blob/main/CHANGELOG.md).

## Try the theme switcher

Save this as `src/pages/theme.astro` and open `/theme` in your dev server. The page starts with your system theme. Toggle it and reload to check that your choice persists.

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

Place `ThemeProvider` once in the document head so it applies the saved theme before the page renders. The shared stylesheet defines global color variables, heading spacing and focus styles.

## Choose components

| Task | Components and examples |
| --- | --- |
| Build a product page | [ProductLayout](https://kit.lockertools.org/product-layout/) supplies navigation and metadata. [WorldsHero](https://kit.lockertools.org/worlds-hero/) pairs a pitch with your own light and dark images. |
| Guide installation | [QuickInstall](https://kit.lockertools.org/quick-install/) opens a dialog. [Setup](https://kit.lockertools.org/setup/) and `bindSetup` carry the selected method into the guide. |
| Show releases | Feed the same release data to [Journal](https://kit.lockertools.org/journal/) for highlights and [Timeline](https://kit.lockertools.org/timeline/) for the full history. |
| Integrate Starlight | Connect [DocsHeader and DocsFooter](https://kit.lockertools.org/docs-navigation/) through [Starlight overrides](https://kit.lockertools.org/starlight/). |
| Index documentation | [llms.txt](https://kit.lockertools.org/llms/) generates a link index from Starlight pages at build time. |

The theme and setup controls work independently. Product footers link to the [LRT directory](https://lockertools.org/products/). Your site supplies its own icon, artwork, commands and release data.

## License

The package is [MIT licensed](https://github.com/Locker-Room-Tools/web-kit/blob/main/LICENSE). See [NOTICE](https://github.com/Locker-Room-Tools/web-kit/blob/main/NOTICE) for attribution. The [Manual artwork and fonts](https://github.com/Locker-Room-Tools/web-kit/blob/main/manual/ASSETS.md) have separate terms and are excluded from the npm package.
