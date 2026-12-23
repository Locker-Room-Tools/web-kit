---
title: Starlight
description: Connect the shared theme and navigation to documentation without changing content or search.
---
Keep the product's sidebar, search ranking and page content in its own Astro project. Configure the shared theme at the Starlight boundary.

## Theme overrides

Create the [header and footer adapters](../docs-navigation/) first. Merge these entries into the site's existing Starlight configuration. The first stylesheet imports [the shared CSS](../colors/#usage).

```js
starlight({
  title: 'Synod',
  expressiveCode: { defaultProps: { wrap: true } },
  customCss: ['./src/theme.css', './src/docs.css'],
  components: {
    Pagination: '@locker-room-tools/web-kit/DocsPagination.astro',
    Header: './src/DocsHeader.astro',
    MobileMenuFooter: './src/DocsFooter.astro',
    ThemeProvider: '@locker-room-tools/web-kit/ThemeProvider.astro',
    ThemeSelect: '@locker-room-tools/web-kit/ThemeButton.astro',
  },
})
```

Starlight supplies the mobile menu. Keep the `ThemeSelect` override even when a custom header renders its own button.

## Custom header

Use [Brand](../product-layout/#brand) for the studio and product links. Render the [theme button](../theme-button/) alongside Starlight's search control.

## Check the integration

- Navigate from the overview to the docs and changelog in both themes.
- Confirm the current product links to the local site root.
- Search for a heading and follow the result to its section.
- Check keyboard navigation and the mobile menu at a narrow width.
