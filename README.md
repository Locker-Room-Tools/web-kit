# LRT Web Kit

Shared Astro components and theme styles for the Synod, Synapse and RDT Go websites.

Each site owns its content, artwork, accent colors and deployment. Client application libraries have a separate lifecycle.

## Layouts and navigation

- [Product layout](manual/src/content/docs/product-layout.mdx) supplies the page head, navigation, theme and footer. Brand combines the site’s artwork with the product switcher.
- [Docs navigation](manual/src/content/docs/docs-navigation.mdx) connects the shared header and mobile footer to Starlight. Each site supplies its own search shortcuts and social links.

## Installation and release components

- [WorldsHero](manual/src/content/docs/worlds-hero.mdx) pairs the product pitch with theme-specific artwork.
- [Setup](manual/src/content/docs/setup.mdx) renders installation choices and checks, with optional copy and guide navigation.
- [Quick Install](manual/src/content/docs/quick-install.mdx) wraps a site's own setup controls in a dialog with a plain installation link.
- [Journal](manual/src/content/docs/journal.mdx) shows up to three published stable releases and optional artwork on the overview.
- [Timeline](manual/src/content/docs/timeline.mdx) renders a page of release entries, filters and pagination. The release detail page can reuse `ReleaseMeta.astro`.

Pass data and URLs from the site's existing release pipeline. The components never load GitHub data or parse changelogs. The Manual uses fixed examples so a product release requires no Web Kit update.

## Branches and releases

Start feature branches from `dev`. Use Conventional Commits and open pull requests back to `dev` for components, the Manual and tests. The checks run on pull requests.

For a release, cut `release/vX.Y.Z` from `dev` and open a pull request into `main`. Merge the release back into `dev` to keep any fixes. Start urgent fixes from `main` on a `hotfix/` branch and bring them back to `dev` after merging. Tags and publication are separate, explicit steps. The manual Publish Web Kit workflow defaults to a dry run. Merging a pull request does not publish the package or deploy the Manual.

See the [first release checklist](RELEASING.md) for registry access, packaging and site migration.

## Manual

The Astro and Starlight documentation lives in [manual](manual/). Run `npm ci` and `npm run dev` from the repository root to edit it. For the compiled site with Pagefind search, run `npm run build` followed by `npm run preview`. Open the local URL printed by Astro.

The overview uses the exported components in three product previews. The theme button changes both the example and the surrounding documentation. Each preview opens destination links in a new tab.

Run `npm run check:manual` and `npm run test:manual` to check types, build the docs and verify the resulting routes, search index and examples. CI runs these checks without deploying the site. [Manual artwork and font notices](manual/ASSETS.md) stay outside the package.

## Local development

Use Node.js 24 and npm. CI checks the components and builds a fixture at `/preview/` without publishing anything.

```sh
npm ci
npm run check
npm test
npm pack
```

Install the resulting archive in a disposable copy of a product's `site/` directory. Run `npm install /path/to/locker-room-tools-web-kit-X.Y.Z.tgz` there. Keep local archive paths out of public pull requests.

## Integration

Import the controls in the product layout and header. Place the theme provider in the head so it can apply the saved theme before the page renders.

```astro
---
import ProductSwitcher from '@locker-room-tools/web-kit/ProductSwitcher.astro';
import ThemeButton from '@locker-room-tools/web-kit/ThemeButton.astro';
import ThemeProvider from '@locker-room-tools/web-kit/ThemeProvider.astro';
---
<html lang="en">
  <head><ThemeProvider /></head>
  <body>
    <ProductSwitcher current="synod" />
    <ThemeButton />
  </body>
</html>
```

Import the site stylesheet in the layout and keep it in Starlight's `customCss`. Start that stylesheet with the shared theme, then add local font faces and the two product accents. For example, Synod uses these colors.

```css
@import '@locker-room-tools/web-kit/theme.css';

:root { --accent: #ff85b4; }
:root[data-theme='light'] { --accent: #ad0044; }
```

Use these Starlight component overrides. A custom docs header can import the same theme button directly.

```js
components: {
  ThemeProvider: '@locker-room-tools/web-kit/ThemeProvider.astro',
  ThemeSelect: '@locker-room-tools/web-kit/ThemeButton.astro',
}
```

Render the switcher once per page. Its current product resolves to the local Astro base. Keep the four icons in the consuming site's `public/products/` directory as `synod-app.svg`, `synapse-app.svg`, `sifilis-app.svg` and `rdt-app.svg`. The package contains no brand artwork or fonts.

Run `npm run check` and `npm test` in the site. Check the switcher on the overview, docs and changelog, then toggle the theme and reload.

## License

The code is available under the [MIT License](LICENSE). The [Manual artwork and fonts](manual/ASSETS.md) have separate terms and are excluded from the npm archive.

The shared controls and styles originate from [Synod](https://github.com/Locker-Room-Tools/synod/tree/f50f9c0/site/src). See [NOTICE](NOTICE) for the original MIT terms.
