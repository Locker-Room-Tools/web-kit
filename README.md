# LRT Web Kit

Astro components for product pages, installation guides and changelogs. Use the same theme across a landing page and Starlight documentation, or import just the components you need.

[npm](https://www.npmjs.com/package/@locker-room-tools/web-kit) · [Component manual](https://github.com/Locker-Room-Tools/web-kit/tree/main/manual/src/content/docs) · [Issues](https://github.com/Locker-Room-Tools/web-kit/issues)

## Install

In an Astro project with `astro@^7.5.2`, run

```sh
npm install @locker-room-tools/web-kit
```

Starlight is optional. Import each component from its own `.astro` path.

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
| Build a product page | [ProductLayout](https://github.com/Locker-Room-Tools/web-kit/blob/main/manual/src/content/docs/product-layout.mdx) supplies navigation and metadata. [WorldsHero](https://github.com/Locker-Room-Tools/web-kit/blob/main/manual/src/content/docs/worlds-hero.mdx) pairs a pitch with your own light and dark images. |
| Guide installation | [QuickInstall](https://github.com/Locker-Room-Tools/web-kit/blob/main/manual/src/content/docs/quick-install.mdx) opens a dialog. [Setup](https://github.com/Locker-Room-Tools/web-kit/blob/main/manual/src/content/docs/setup.mdx) and `bindSetup` carry the selected method into the guide. |
| Show releases | Feed the same release data to [Journal](https://github.com/Locker-Room-Tools/web-kit/blob/main/manual/src/content/docs/journal.mdx) for highlights and [Timeline](https://github.com/Locker-Room-Tools/web-kit/blob/main/manual/src/content/docs/timeline.mdx) for the full history. |
| Integrate Starlight | Connect [DocsHeader and DocsFooter](https://github.com/Locker-Room-Tools/web-kit/blob/main/manual/src/content/docs/docs-navigation.mdx) through [Starlight overrides](https://github.com/Locker-Room-Tools/web-kit/blob/main/manual/src/content/docs/starlight.md). |

The theme and setup controls work independently. The full product layout links to Locker Room Tools, and [ProductSwitcher](https://github.com/Locker-Room-Tools/web-kit/blob/main/manual/src/content/docs/product-switcher.mdx) uses a fixed LRT catalog. Your site supplies the icons, artwork, commands and release data.

## License

The package is [MIT licensed](https://github.com/Locker-Room-Tools/web-kit/blob/main/LICENSE). See [NOTICE](https://github.com/Locker-Room-Tools/web-kit/blob/main/NOTICE) for attribution. The [Manual artwork and fonts](https://github.com/Locker-Room-Tools/web-kit/blob/main/manual/ASSETS.md) have separate terms and are excluded from the npm package.
